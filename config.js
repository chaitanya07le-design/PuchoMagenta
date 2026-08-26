// ============================================================
// TALLY DATA API (replaces Google Sheets as the read path)
// ============================================================
// Flow: POST TOKEN_WEBHOOK_URL with {token_key} → {keycloakJwt, agentId},
// then POST EXECUTE_URL with Bearer JWT + {templateNo, agentId} → {status, content}.
// See src/lib/tallyApi.js for the client.

export const TALLY_API = {
  /** Per-client token-minting webhook (from .env, inlined at build time). */
  TOKEN_WEBHOOK_URL: import.meta.env.TALLY_TOKEN_WEBHOOK_URL || 'https://studio.pucho.ai/api/v1/webhooks/buGIGAevh6krON0u0BCMF',

  /** Access key the webhook requires in its body as token_key. */
  TOKEN_KEY: import.meta.env.TALLY_TOKEN_KEY || 'test',

  /** Template execution endpoint — same-origin path through the nginx/Vite
   *  proxy, because core-api.pucho.ai sends no CORS headers. */
  EXECUTE_URL: import.meta.env.TALLY_EXECUTE_URL || 'https://core-api.pucho.ai/fapi/v1/pucho_piece/tally_templates_v3',

  get isConfigured() {
    return !!(this.TOKEN_WEBHOOK_URL && this.TOKEN_KEY);
  },
};