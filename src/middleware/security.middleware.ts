// src/middleware/security.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { cspConfig } from '../config/csp.config';
import helmet from 'helmet';

// Apply CSP middleware based on configuration
export const cspMiddleware = helmet.contentSecurityPolicy(cspConfig);

// Add security headers middleware
export const securityHeaders = (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  // Set security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), interest-cohort=()'
  );
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
  
  next();
};