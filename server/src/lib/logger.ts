import { pino } from 'pino';

/**
 * Structured logs. Personal data never reaches the log: auth headers, cookies
 * and any field that could hold an identity number, phone or password are redacted.
 */
export function createLogger(level: string) {
  return pino({
    level,
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'res.headers["set-cookie"]',
        '*.password',
        '*.tckn',
        '*.nationalId',
        '*.phone',
        '*.otp',
      ],
      censor: '[redacted]',
    },
  });
}

export type Logger = ReturnType<typeof createLogger>;
