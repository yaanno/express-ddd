import { Request, Response, NextFunction } from 'express';
// @ts-ignore
import xss from 'xss-clean';
import { logger } from '../shared/logger';

/**
 * Middleware to sanitize request body, query, and params
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @param {NextFunction} next - The next function
 */
export const sanitizeInputs = [
  /**
   * @description: Trim and escape all string fields in the request body
   */
  (req: Request, res: Response, next: NextFunction) => {
    try {
      /**
       * @description: Sanitize request body
       */
      // if (req.body) {
      //   Object.keys(req.body).forEach(key => {
      //     if (typeof req.body[key] === 'string') {
      //       logger.info('Sanitizing input', { key, value: req.body[key] });
      //       req.body[key] = xss(req.body[key].trim());
      //     }
      //   });
      // }

      /**
       * @description: Sanitize query parameters
       */
      if (req.query) {
        Object.keys(req.query).forEach(key => {
          if (typeof req.query[key] === 'string') {
            logger.info('Sanitizing input', { key, value: req.query[key] });
            req.query[key] = xss(String(req.query[key]).trim());
          }
        });
      }

      /**
       * @description: Sanitize route parameters
       */
      if (req.params) {
        Object.keys(req.params).forEach(key => {
          if (typeof req.params[key] === 'string') {
            logger.info('Sanitizing input', { key, value: req.params[key] });
            req.params[key] = xss(String(req.params[key]).trim());
          }
        });
      }

      next();
    } catch (error) {
      logger.error('Error in sanitizeInputs middleware', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      next(error);
    }
  },
  
  /**
   * @description: Add security headers using helmet
   * @param {Request} req - The request object
   * @param {Response} res - The response object
   * @param {NextFunction} next - The next function
   */
  (req: Request, res: Response, next: NextFunction) => {
    /**
     * @description: Set security headers
     */
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    res.setHeader('Content-Security-Policy', "default-src 'self'");
    
    next();
  }
];

/**
 * Middleware to validate and sanitize order creation input
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @param {NextFunction} next - The next function
 */
// export const validateAndSanitizeOrderInput = [
//   // Validate and sanitize userId
//   body('userId')
//     .trim()
//     .notEmpty().withMessage('User ID is required')
//     .isString().withMessage('User ID must be a string')
//     .isLength({ min: 1, max: 100 }).withMessage('User ID must be between 1 and 100 characters')
//     .escape(),
    
//   // Validate and sanitize userEmail
//   body('userEmail')
//     .trim()
//     .notEmpty().withMessage('Email is required')
//     .isEmail().withMessage('Please provide a valid email')
//     .normalizeEmail()
//     .escape(),
    
//   // Validate and sanitize productIds
//   body('productIds')
//     .isArray().withMessage('Product IDs must be an array')
//     .notEmpty().withMessage('At least one product ID is required')
//     .custom((value: string[]) => {
//       return value.every(id => typeof id === 'string' && id.length > 0);
//     }).withMessage('Each product ID must be a non-empty string')
//     .customSanitizer((value: string[]) => {
//       return value.map(id => xss(id.trim()));
//     }),
    
//   // Sanitize any other fields
//   sanitizeBody('*').escape()
// ];
