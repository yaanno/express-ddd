// src/config/csp.config.ts
import { contentSecurityPolicy } from 'helmet';

type ContentSecurityPolicyOptions = Parameters<typeof contentSecurityPolicy>[0];

// Default CSP configuration - adjust based on your needs
export const cspConfig: ContentSecurityPolicyOptions = {
  directives: {
    defaultSrc: ["'self'"], // Default policy for loading resources
    baseUri: ["'self'"], // Restrict the base URL for relative URLs
    blockAllMixedContent: [], // Block loading mixed content
    fontSrc: ["'self'", 'https:', 'data:'], // Font sources
    frameAncestors: ["'self'"], // Restrict embedding in iframes
    imgSrc: ["'self'", 'data:', 'https:'], // Image sources
    objectSrc: ["'none'"], // Prevent plugins like Flash
    scriptSrc: [
      "'self'",
      "'unsafe-inline'", // Try to avoid this in production
      "'unsafe-eval'", // Try to avoid this in production
    ],
    scriptSrcAttr: ["'none'"], // Prevent inline event handlers
    styleSrc: ["'self'", "'unsafe-inline'", 'https:'], // Stylesheet sources
    upgradeInsecureRequests: [], // Upgrade HTTP to HTTPS
    connectSrc: ["'self'", 'https://localhost:3000'], // API endpoints
  },
  reportOnly: process.env.NODE_ENV === 'development', // Only report in development
};