import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Animated,
  StatusBar,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { BrowserProvider, useBrowser, browserActions } from './context/BrowserContext';
import { ThemeProvider, useTheme } from './theme/ThemeProvider';
import TabView from './components/TabView';
import URLBar from './components/URLBar';
import Sidebar from './components/Sidebar';
import CachedWebView, { CachedWebViewRef } from './components/CachedWebView';
import { Tab } from './types';
import { processURL } from './utils/urlProcessor';

/**
 * Browser component - contains the main browser logic and layout
 */
const Browser: React.FC = () => {
  const { state, dispatch } = useBrowser();
  const { theme } = useTheme();
  const [urlInput, setUrlInput] = useState('');
  const webViewRefs = useRef<{ [key: string]: CachedWebViewRef }>({});
  const sidebarWidth = useRef(new Animated.Value(0)).current;

  // Get the currently active tab
  const activeTab: Tab | undefined = state.tabs[state.activeTabIndex];

  // Update URL input when active tab changes
  useEffect(() => {
    if (activeTab) {
      setUrlInput(activeTab.url);
    }
  }, [activeTab?.url, state.activeTabIndex]);

  // Handle sidebar animation
  useEffect(() => {
    const toValue = state.isSidebarVisible ? 300 : 0;
    
    Animated.timing(sidebarWidth, {
      toValue,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [state.isSidebarVisible, sidebarWidth]);

  // Android back button handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (activeTab?.canGoBack && activeTab && webViewRefs.current[activeTab.id]) {
        webViewRefs.current[activeTab.id].goBack();
        return true; // Prevent default behavior
      }
      return false; // Allow default behavior (exit app)
    });

    return () => backHandler.remove();
  }, [activeTab?.canGoBack, activeTab?.id]);

  // URL bar handlers
  const handleGo = () => {
    if (urlInput) {
      const processedUrl = processURL(urlInput);
      // Update the active tab's URL, which will trigger a re-render with new source
      dispatch(browserActions.updateActiveTab({ url: processedUrl, isLoading: true }));
    }
  };

  const handleGoBack = () => {
    if (activeTab && webViewRefs.current[activeTab.id]) {
      webViewRefs.current[activeTab.id].goBack();
    }
  };

  const handleGoForward = () => {
    if (activeTab && webViewRefs.current[activeTab.id]) {
      webViewRefs.current[activeTab.id].goForward();
    }
  };

  const handleReload = () => {
    if (activeTab && webViewRefs.current[activeTab.id]) {
      if (activeTab.isLoading) {
        webViewRefs.current[activeTab.id].stopLoading();
        dispatch(browserActions.updateActiveTab({ isLoading: false }));
      } else {
        webViewRefs.current[activeTab.id].reload();
        dispatch(browserActions.updateActiveTab({ isLoading: true }));
      }
    }
  };

  const handleToggleSidebar = () => {
    dispatch(browserActions.toggleSidebar());
  };

  // WebView navigation state change handler
  const handleNavigationStateChange = (navState: any) => {
    dispatch(browserActions.updateActiveTab({
      url: navState.url,
      title: navState.title || 'Untitled',
      canGoBack: navState.canGoBack,
      canGoForward: navState.canGoForward,
      isLoading: navState.loading,
    }));
  };

  const handleLoadStart = () => {
    dispatch(browserActions.updateActiveTab({ isLoading: true }));
  };

  const handleLoadEnd = () => {
    dispatch(browserActions.updateActiveTab({ isLoading: false }));
  };

  const handleError = () => {
    dispatch(browserActions.updateActiveTab({ isLoading: false }));
  };

  // Don't render if no active tab (shouldn't happen due to context logic)
  if (!activeTab) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.surface}
      />
      
      {/* Tab Bar */}
      <TabView />
      
      {/* URL Bar */}
      <URLBar
        url={urlInput}
        onURLChange={setUrlInput}
        onGo={handleGo}
        onGoBack={handleGoBack}
        canGoBack={activeTab.canGoBack}
        onGoForward={handleGoForward}
        canGoForward={activeTab.canGoForward}
        onToggleSidebar={handleToggleSidebar}
        onReload={handleReload}
        isLoading={activeTab.isLoading}
      />

      {/* Main Content Area */}
      <View style={styles.contentContainer}>
        {/* WebView Container */}
        <View style={styles.webViewContainer}>
          {state.tabs.map((tab, index) => (
            <CachedWebView
              key={tab.id}
              ref={(ref) => {
                if (ref) {
                  webViewRefs.current[tab.id] = ref;
                } else {
                  delete webViewRefs.current[tab.id];
                }
              }}
              tab={tab}
              isActive={index === state.activeTabIndex}
              onNavigationStateChange={(navState) => {
                // Only update if this is the active tab to prevent title conflicts
                if (index === state.activeTabIndex) {
                  handleNavigationStateChange(navState);
                }
              }}
              onLoadStart={() => {
                if (index === state.activeTabIndex) {
                  handleLoadStart();
                }
              }}
              onLoadEnd={() => {
                if (index === state.activeTabIndex) {
                  handleLoadEnd();
                }
              }}
              onError={() => {
                if (index === state.activeTabIndex) {
                  handleError();
                }
              }}
              backgroundColor={theme.colors.surface}
            />
          ))}
        </View>

        {/* Animated Sidebar */}
        <Animated.View style={[styles.sidebarContainer, { width: sidebarWidth }]}>
          <Sidebar />
        </Animated.View>
      </View>
    </View>
  );
};

/**
 * Main App component with context providers
 */
const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserProvider>
        <Browser />
      </BrowserProvider>
    </ThemeProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  webViewContainer: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
  sidebarContainer: {
    overflow: 'hidden',
  },
});

export default App;
