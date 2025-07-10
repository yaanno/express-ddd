import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const { combine, timestamp, printf, colorize, json } = winston.format;

/**
 * Log format
 * @param {Object} meta - The meta data
 * @returns {string} The log format
 */
const logFormat = printf(({ level, message, timestamp, ...meta }) => {
  return `${timestamp} [${level}]: ${message} ${
    Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''
  }`;
});

/**
 * Create logs directory
 * @returns {string} The logs directory
 */
const logsDir = path.join(process.cwd(), 'logs');

/**
 * Define different log formats for different environments
 * @returns {Object} The log formats
 */
const devFormat = combine(
  colorize(),
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  logFormat
);

/**
 * Define log format for production environment
 * @returns {Object} The log format
 */
const prodFormat = combine(
  timestamp(),
  json()
);

/**
 * Get log level from environment variable or default to 'info'
 * @returns {string} The log level
 */
const logLevel = process.env.LOG_LEVEL || 'info';

/**
 * Create logger instance
 * @returns {Logger} The logger instance
 */
const logger = winston.createLogger({
  level: logLevel,  // Set the default log level
  format: process.env.NODE_ENV === 'production' ? prodFormat : devFormat,
  defaultMeta: { service: 'express-ddd' },
  transports: [
    // Console transport for all environments
    new winston.transports.Console({
      format: devFormat,
      level: logLevel, // Ensure console respects the log level
    }),
    // File transport for all logs (including debug)
    new DailyRotateFile({
      level: 'debug', // Capture all levels up to debug in the combined log
      filename: path.join(logsDir, 'combined-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d',
    }),
    // File transport for errors only
    new DailyRotateFile({
      level: 'error',
      filename: path.join(logsDir, 'error-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '30d',
    }),
  ],
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, 'exceptions.log'),
    }),
  ],
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, 'rejections.log'),
    }),
  ],
});

/**
 * Handle uncaught exceptions and promise rejections
 * @returns {void}
 */
if (process.env.NODE_ENV !== 'production') {
  logger.exceptions.handle(
    new winston.transports.Console({
      format: devFormat,
    })
  );
}

/**
 * Log unhandled promise rejections
 * @returns {void}
 */
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', { promise, reason });
});

export { logger };
