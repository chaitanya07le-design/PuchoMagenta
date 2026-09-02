import { Router } from 'express';
import crypto from 'crypto';
import { storeAccessToken } from '../services/tallyLiveService.js';

const router = Router();

function secretsMatch(received, expected) {
  if (typeof received !== 'string' || typeof expected !== 'string') return false;
  const receivedBuffer = Buffer.from(received);
  const expectedBuffer = Buffer.from(expected);
  return receivedBuffer.length === expectedBuffer.length
    && crypto.timingSafeEqual(receivedBuffer, expectedBuffer);
}

router.post('/token', (req, res) => {
  const callbackSecret = process.env.PUCHO_TALLY_CALLBACK_SECRET;

  if (!callbackSecret) {
    console.error('[Tally] PUCHO_TALLY_CALLBACK_SECRET is not configured');
    return res.status(503).json({ error: 'Tally callback is not configured' });
  }

  if (!secretsMatch(req.get('x-pucho-callback-secret'), callbackSecret)) {
    return res.status(401).json({ error: 'Unauthorized callback' });
  }

  try {
    // The workflow HTTP piece wraps the body in { data: { ... } }
    const payload = (req.body || {}).data || req.body || {};
    const { accessToken, agentId } = payload;
    storeAccessToken(accessToken, agentId);
    res.status(200).json({ received: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
