import { ErrorRequestHandler } from 'express';

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status: number = (err as { status?: number }).status ?? 500;
  res.status(status).json({ message: (err as Error).message ?? 'Internal Server Error' });
};

export default errorHandler;
