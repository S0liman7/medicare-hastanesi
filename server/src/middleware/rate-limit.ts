import { rateLimit } from 'express-rate-limit';

/**
 * Rate limits. Public pages get a generous limit; phase 2 adds strict limits
 * for login and OTP, and phase 5 one for the chat endpoint.
 */
export const publicLimiter = rateLimit({
  windowMs: 60_000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'rate_limited', message: 'Too many requests' } },
});
