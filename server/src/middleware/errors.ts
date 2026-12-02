import type { ErrorRequestHandler, RequestHandler } from 'express';

/** An error the client may see: a stable code (translated on the client) and an HTTP status. */
export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message?: string,
  ) {
    super(message ?? code);
  }
}

export const notFound: RequestHandler = (_req, _res, next) => {
  next(new AppError(404, 'not_found', 'No such endpoint'));
};

/** Every error leaves as { error: { code, message } }; internal details stay in the log. */
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message } });
    return;
  }
  const status = typeof err?.status === 'number' && err.status < 500 ? err.status : 500;
  if (status === 500) req.log?.error({ err }, 'unhandled error');
  res.status(status).json({
    error: {
      code: status === 500 ? 'internal_error' : 'bad_request',
      message: status === 500 ? 'Something went wrong' : String(err?.message ?? 'Bad request'),
    },
  });
};
