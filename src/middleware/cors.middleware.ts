import cors from 'cors';

/**
* @param {Request} req - The request object
* @param {Response} res - The response object
* @param {NextFunction} next - The next function
*/
export const corsMiddleware = cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.ALLOWED_ORIGINS?.split(',') || [] 
    : '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
});