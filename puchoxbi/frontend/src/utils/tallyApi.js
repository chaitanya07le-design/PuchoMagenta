import { TALLY_API } from '../config';

/**
 * Client for the Tally template API — the app's replacement for reading
 * workflow-populated Google Sheets.
 *
 * Auth chain (verified against the live endpoints):
 *   1. POST TOKEN_WEBHOOK_URL with {token_key}  → {accessToken, agentId}
 *   2. POST EXECUTE_URL (via same-origin proxy) with Bearer JWT +
 *      {templateNo, agentId}                    → {status, content: [...]}
 *
 * The webhook serves a CACHED JWT — calling it again within the token's
 * lifetime returns the same token, not a fresh one. So expiry is read from the
 * token's own `exp` claim, never assumed from fetch time.
 */

// Refresh when less than this much validity remains. Covers clock skew and the
// duration of a slow template call started just before expiry.
const TOKEN_REFRESH_MARGIN_MS = 90 * 1000;

// Template results are cached briefly so navigation and StrictMode
// double-mounts don't re-run the same Tally query back-to-back.
const RESULT_CACHE_TTL_MS = 3 * 60 * 1000;

export class TallyApiError extends Error {
    constructor(message, { code, status } = {}) {
        super(message);
        this.name = 'TallyApiError';
        /** 'not_configured' | 'auth' | 'template' | 'agent' | 'network' | 'server' */
        this.code = code;
        this.status = status;
    }
}

// ─── Auth (JWT + agentId) ────────────────────────────────────────────────────

let _auth = { jwt: null, agentId: null, expMs: 0, inflight: null };

const decodeExpMs = (jwt) => {
    try {
        const payload = JSON.parse(atob(jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        return (payload.exp || 0) * 1000;
    } catch {
        return 0;
    }
};

const fetchAuth = async () => {
    let response;
    try {
        response = await fetch(TALLY_API.TOKEN_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ secret: TALLY_API.TOKEN_KEY }),
        });
    } catch {
        throw new TallyApiError('Could not reach the Pucho token service.', { code: 'network' });
    }

    // A wrong token_key surfaces as a generic 500 flow failure — the flow has
    // no unauthorized branch — so any non-OK here is treated as an auth problem.
    if (!response.ok) {
        throw new TallyApiError(
            'Pucho token service rejected the request — check TALLY_TOKEN_WEBHOOK_URL and TALLY_TOKEN_KEY.',
            { code: 'auth', status: response.status }
        );
    }

    const data = await response.json().catch(() => ({}));
    // Current webhooks return accessToken; keycloakJwt kept as a fallback for
    // client deployments whose flow predates the rename.
    const jwt = data.accessToken || data.keycloakJwt;
    if (!jwt || !data.agentId) {
        throw new TallyApiError('Token service returned an unexpected response.', { code: 'auth' });
    }

    _auth = {
        jwt,
        agentId: data.agentId,
        expMs: decodeExpMs(jwt),
        inflight: null,
    };
    return _auth;
};

/** Valid auth, refreshing if missing or near expiry. De-dupes concurrent callers. */
const getAuth = async () => {
    if (!TALLY_API.isConfigured) {
        throw new TallyApiError(
            'Tally API is not configured — set TALLY_TOKEN_WEBHOOK_URL and TALLY_TOKEN_KEY in .env and rebuild.',
            { code: 'not_configured' }
        );
    }
    if (_auth.jwt && Date.now() < _auth.expMs - TOKEN_REFRESH_MARGIN_MS) return _auth;
    if (!_auth.inflight) {
        _auth.inflight = fetchAuth().catch((err) => {
            _auth.inflight = null;
            throw err;
        });
    }
    return _auth.inflight;
};

// ─── Template execution ──────────────────────────────────────────────────────

const _results = new Map(); // cacheKey -> { at, data, inflight }

const executeOnce = async (templateNo, variables) => {
    const { jwt, agentId } = await getAuth();

    let response;
    try {
        response = await fetch(TALLY_API.EXECUTE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${jwt}`,
            },
            body: JSON.stringify({
                templateNo,
                agentId,
                ...(variables && Object.keys(variables).length ? { variables } : {}),
            }),
        });
    } catch {
        throw new TallyApiError('Could not reach the Tally data API.', { code: 'network' });
    }

    if (response.status === 401) {
        // JWT expired between check and use — drop it so the next call re-mints.
        _auth = { jwt: null, agentId: null, expMs: 0, inflight: null };
        throw new TallyApiError('Tally API session expired.', { code: 'auth', status: 401 });
    }

    const body = await response.json().catch(() => ({}));

    if (body.status !== 'success') {
        const message = body.message || `Tally API request failed (HTTP ${response.status}).`;
        const code = /template not found/i.test(message) ? 'template'
            : /agent not found/i.test(message) ? 'agent'
            : 'server';
        throw new TallyApiError(message, { code, status: response.status });
    }

    return Array.isArray(body.content) ? body.content : [];
};

/**
 * Execute a Tally template and return its rows.
 *
 * @param {number} templateNo  Template number from the v3 list (1–42).
 * @param {object} [options]
 * @param {object} [options.variables]  Template variables, if any.
 * @param {boolean} [options.fresh]     Skip the result cache.
 * @returns {Promise<object[]>}
 */
export const executeTemplate = async (templateNo, { variables, fresh = false } = {}) => {
    const key = `${templateNo}:${JSON.stringify(variables || {})}`;
    let entry = _results.get(key);
    if (!entry) {
        entry = { at: 0, data: null, inflight: null };
        _results.set(key, entry);
    }

    if (!fresh && entry.data && Date.now() - entry.at < RESULT_CACHE_TTL_MS) return entry.data;
    if (entry.inflight) return entry.inflight;

    entry.inflight = (async () => {
        try {
            let rows;
            try {
                rows = await executeOnce(templateNo, variables);
            } catch (err) {
                // One retry on an expired-session 401: executeOnce cleared the
                // token, so this attempt re-mints and re-runs.
                if (err.code === 'auth' && err.status === 401) {
                    rows = await executeOnce(templateNo, variables);
                } else {
                    throw err;
                }
            }
            // Cache only non-empty results so transient empties retry next call.
            if (rows.length > 0) {
                entry.at = Date.now();
                entry.data = rows;
            }
            return rows;
        } finally {
            entry.inflight = null;
        }
    })();

    return entry.inflight;
};

/** Drop cached template results (e.g. for a manual refresh action). */
export const clearTallyCache = () => {
    _results.clear();
};
