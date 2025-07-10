import { contentSecurityPolicy } from 'helmet';

type ContentSecurityPolicyOptions = Parameters<typeof contentSecurityPolicy>[0];

/**
 * @description: Content Security Policy configuration
 * @param {ContentSecurityPolicyOptions} cspConfig - The content security policy configuration
 * @returns {ContentSecurityPolicyOptions} The content security policy configuration
 */
export const cspConfig: ContentSecurityPolicyOptions = {
  directives: {
    defaultSrc: ["'self'"],
    baseUri: ["'self'"],
    blockAllMixedContent: [],
    fontSrc: ["'self'", 'https:', 'data:'],
    frameAncestors: ["'self'"],
    imgSrc: ["'self'", 'data:', 'https:'],
    objectSrc: ["'none'"],
    scriptSrc: [
      "'self'",
      "'unsafe-inline'",
      "'unsafe-eval'",
    ],
    scriptSrcAttr: ["'none'"],
    styleSrc: ["'self'", "'unsafe-inline'", 'https:'],
    upgradeInsecureRequests: [],
    connectSrc: ["'self'", 'https://localhost:3000'],
  },
  reportOnly: process.env.NODE_ENV === 'development',
};