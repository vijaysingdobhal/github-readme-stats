// @ts-check

/**
 * Analytics integration for tracking API usage with Vercel Web Analytics
 * This module provides utilities to track API requests and events
 */

import { inject } from "@vercel/analytics";

/**
 * Initialize Vercel Web Analytics
 * This should be called once when the serverless function starts
 */
export const initializeAnalytics = () => {
  try {
    // Initialize Vercel Web Analytics for server-side tracking
    // The inject function sets up tracking for the current environment
    inject();
  } catch (error) {
    // Analytics initialization should not fail the API request
    console.warn("Failed to initialize Web Analytics:", error.message);
  }
};

/**
 * Track a custom event for analytics
 * @param {string} eventName - The name of the event to track
 * @param {Object} eventData - Optional data to include with the event
 */
export const trackEvent = (eventName, eventData = {}) => {
  try {
    // Use the global 'va' function to track custom events
    // This is set up by the inject() function
    if (typeof window !== "undefined" && window.va) {
      window.va("event", {
        name: eventName,
        ...eventData,
      });
    }
  } catch (error) {
    // Event tracking should not fail the API request
    console.warn("Failed to track event:", error.message);
  }
};
