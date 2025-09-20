import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Tab } from '../types';

/**
 * Browser state interface
 */
interface BrowserState {
  tabs: Tab[];
  activeTabIndex: number;
  isSidebarVisible: boolean;
}

/**
 * Action types for the browser reducer
 */
type BrowserAction =
  | { type: 'ADD_TAB'; payload: Tab }
  | { type: 'CLOSE_TAB'; payload: { id: string } }
  | { type: 'SET_ACTIVE_TAB'; payload: { index: number } }
  | { 
      type: 'UPDATE_ACTIVE_TAB'; 
      payload: Partial<Pick<Tab, 'url' | 'title' | 'canGoBack' | 'canGoForward' | 'isLoading' | 'favicon'>> 
    }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'CACHE_TAB_STATE'; payload: { id: string; webViewState: any } };

/**
 * Context value interface
 */
interface BrowserContextValue {
  state: BrowserState;
  dispatch: React.Dispatch<BrowserAction>;
}

/**
 * Generate a unique tab ID
 */
const generateTabId = (): string => {
  return `tab-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Initial browser state
 */
const initialState: BrowserState = {
  tabs: [
    {
      id: generateTabId(),
      url: 'https://www.google.com',
      title: 'Google',
      canGoBack: false,
      canGoForward: false,
      isLoading: false,
      lastUpdated: Date.now(),
    },
  ],
  activeTabIndex: 0,
  isSidebarVisible: false,
};

/**
 * Browser reducer function
 */
const browserReducer = (state: BrowserState, action: BrowserAction): BrowserState => {
  switch (action.type) {
    case 'ADD_TAB': {
      const newTabs = [...state.tabs, action.payload];
      return {
        ...state,
        tabs: newTabs,
        activeTabIndex: newTabs.length - 1,
      };
    }

    case 'CLOSE_TAB': {
      const { id } = action.payload;
      const tabIndex = state.tabs.findIndex(tab => tab.id === id);
      
      if (tabIndex === -1) {
        // Tab not found, return current state
        return state;
      }

      const newTabs = state.tabs.filter(tab => tab.id !== id);
      
      // If this was the last tab, exit the application
      if (newTabs.length === 0) {
        process.exit(0);
        return state; // This won't be reached, but TypeScript requires it
      }

      let newActiveTabIndex = state.activeTabIndex;
      
      // If we closed the active tab, determine the new active tab
      if (tabIndex === state.activeTabIndex) {
        if (tabIndex > 0) {
          // Set active tab to the one on the left
          newActiveTabIndex = tabIndex - 1;
        } else {
          // If we closed the first tab, keep index 0 (which is now a different tab)
          newActiveTabIndex = 0;
        }
      } else if (tabIndex < state.activeTabIndex) {
        // If we closed a tab to the left of the active tab, adjust the index
        newActiveTabIndex = state.activeTabIndex - 1;
      }
      // If we closed a tab to the right of the active tab, index stays the same

      return {
        ...state,
        tabs: newTabs,
        activeTabIndex: newActiveTabIndex,
      };
    }

    case 'SET_ACTIVE_TAB': {
      const { index } = action.payload;
      if (index >= 0 && index < state.tabs.length) {
        return {
          ...state,
          activeTabIndex: index,
        };
      }
      return state;
    }

    case 'UPDATE_ACTIVE_TAB': {
      const updatedTabs = state.tabs.map((tab, index) => {
        if (index === state.activeTabIndex) {
          return { 
            ...tab, 
            ...action.payload,
            lastUpdated: Date.now(),
          };
        }
        return tab;
      });

      return {
        ...state,
        tabs: updatedTabs,
      };
    }

    case 'CACHE_TAB_STATE': {
      const { id, webViewState } = action.payload;
      const updatedTabs = state.tabs.map(tab => {
        if (tab.id === id) {
          return { ...tab, webViewState };
        }
        return tab;
      });

      return {
        ...state,
        tabs: updatedTabs,
      };
    }

    case 'TOGGLE_SIDEBAR': {
      return {
        ...state,
        isSidebarVisible: !state.isSidebarVisible,
      };
    }

    default:
      return state;
  }
};

/**
 * Browser context
 */
const BrowserContext = createContext<BrowserContextValue | undefined>(undefined);

/**
 * Browser provider component props
 */
interface BrowserProviderProps {
  children: ReactNode;
}

/**
 * Browser provider component that wraps children with context
 */
export const BrowserProvider: React.FC<BrowserProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(browserReducer, initialState);

  const value: BrowserContextValue = {
    state,
    dispatch,
  };

  return (
    <BrowserContext.Provider value={value}>
      {children}
    </BrowserContext.Provider>
  );
};

/**
 * Custom hook to access browser context
 * @throws Error if used outside of BrowserProvider
 */
export const useBrowser = (): BrowserContextValue => {
  const context = useContext(BrowserContext);
  
  if (context === undefined) {
    throw new Error('useBrowser must be used within a BrowserProvider');
  }
  
  return context;
};

/**
 * Helper functions for common actions
 */
export const browserActions = {
  addTab: (tab: Omit<Tab, 'id' | 'lastUpdated'>): BrowserAction => ({
    type: 'ADD_TAB',
    payload: { 
      ...tab, 
      id: generateTabId(),
      lastUpdated: Date.now(),
    },
  }),
  
  closeTab: (id: string): BrowserAction => ({
    type: 'CLOSE_TAB',
    payload: { id },
  }),
  
  setActiveTab: (index: number): BrowserAction => ({
    type: 'SET_ACTIVE_TAB',
    payload: { index },
  }),
  
  updateActiveTab: (updates: Partial<Pick<Tab, 'url' | 'title' | 'canGoBack' | 'canGoForward' | 'isLoading' | 'favicon'>>): BrowserAction => ({
    type: 'UPDATE_ACTIVE_TAB',
    payload: updates,
  }),
  
  toggleSidebar: (): BrowserAction => ({
    type: 'TOGGLE_SIDEBAR',
  }),

  cacheTabState: (id: string, webViewState: any): BrowserAction => ({
    type: 'CACHE_TAB_STATE',
    payload: { id, webViewState },
  }),
};