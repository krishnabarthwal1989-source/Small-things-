/**
 * Vercel Web Analytics integration
 * This module initializes Vercel Web Analytics for the application.
 * @see https://vercel.com/docs/analytics/quickstart
 */
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detect environment (development/production)
  debug: false, // Set to true to enable debug logging in development
});
