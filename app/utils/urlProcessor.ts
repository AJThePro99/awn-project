/**
 * URL processing utilities for smart navigation
 */

/**
 * Processes a raw URL input and returns a valid, complete URL
 * @param input - Raw user input
 * @returns Processed URL ready for navigation
 */
export const processURL = (input: string): string => {
  if (!input || input.trim() === '') {
    return 'https://www.google.com';
  }

  const trimmedInput = input.trim();

  // If it already has a protocol, return as-is
  if (trimmedInput.startsWith('http://') || trimmedInput.startsWith('https://')) {
    return trimmedInput;
  }

  // If it looks like a search query (contains spaces or no dots)
  if (trimmedInput.includes(' ') || !trimmedInput.includes('.')) {
    return `https://www.google.com/search?q=${encodeURIComponent(trimmedInput)}`;
  }

  // Common domain shortcuts
  const domainShortcuts: Record<string, string> = {
    'google.com': 'https://www.google.com',
    'youtube.com': 'https://www.youtube.com',
    'github.com': 'https://github.com',
    'stackoverflow.com': 'https://stackoverflow.com',
    'reddit.com': 'https://www.reddit.com',
    'twitter.com': 'https://twitter.com',
    'facebook.com': 'https://www.facebook.com',
    'instagram.com': 'https://www.instagram.com',
    'linkedin.com': 'https://www.linkedin.com',
    'amazon.com': 'https://www.amazon.com',
    'wikipedia.org': 'https://www.wikipedia.org',
  };

  // Check for domain shortcuts
  const lowerInput = trimmedInput.toLowerCase();
  if (domainShortcuts[lowerInput]) {
    return domainShortcuts[lowerInput];
  }

  // If it starts with www., add https://
  if (trimmedInput.startsWith('www.')) {
    return `https://${trimmedInput}`;
  }

  // If it looks like a domain (contains dots), add https://www.
  if (trimmedInput.includes('.')) {
    return `https://www.${trimmedInput}`;
  }

  // Default to Google search
  return `https://www.google.com/search?q=${encodeURIComponent(trimmedInput)}`;
};

/**
 * Validates if a string is a valid URL
 * @param url - URL string to validate
 * @returns boolean indicating if URL is valid
 */
export const isValidURL = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Extracts domain from URL for display purposes
 * @param url - Full URL
 * @returns Domain name
 */
export const extractDomain = (url: string): string => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return url;
  }
};