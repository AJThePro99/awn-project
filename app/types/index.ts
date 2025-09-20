/**
 * Core TypeScript type definitions for the Agentic Web Navigator
 */

/**
 * Represents a browser tab with navigation state and caching
 */
export interface Tab {
  /** Unique identifier for the tab */
  id: string;
  /** Current URL of the tab */
  url: string;
  /** Page title, defaults to "New Tab" */
  title: string;
  /** Whether the tab can navigate backwards */
  canGoBack: boolean;
  /** Whether the tab can navigate forwards */
  canGoForward: boolean;
  /** Loading state of the tab */
  isLoading: boolean;
  /** Cached WebView state for faster tab switching */
  webViewState?: any;
  /** Favicon URL for the tab */
  favicon?: string;
  /** Last updated timestamp */
  lastUpdated: number;
}

/**
 * Represents a history item for future navigation history features
 */
export interface HistoryItem {
  /** URL of the history item */
  url: string;
  /** Title of the page */
  title: string;
  /** Timestamp when the page was visited */
  timestamp: number;
}