import React, { useRef, useEffect, forwardRef, useImperativeHandle, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import { Tab } from '../types';
import { isMediaHeavySite, getMediaOptimizationScript, mediaCSSOptimizations } from '../utils/mediaOptimizations';

interface CachedWebViewProps {
  tab: Tab;
  isActive: boolean;
  onNavigationStateChange: (navState: any) => void;
  onLoadStart: () => void;
  onLoadEnd: () => void;
  onError: () => void;
  backgroundColor: string;
}

interface CachedWebViewRef {
  goBack: () => void;
  goForward: () => void;
  reload: () => void;
  stopLoading: () => void;
}

/**
 * CachedWebView component - maintains WebView instances for better tab switching performance
 */
const CachedWebView = forwardRef<CachedWebViewRef, CachedWebViewProps>(({
  tab,
  isActive,
  onNavigationStateChange,
  onLoadStart,
  onLoadEnd,
  onError,
  backgroundColor,
}, ref) => {
  const webViewRef = useRef<WebView>(null);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useImperativeHandle(ref, () => ({
    goBack: () => webViewRef.current?.goBack(),
    goForward: () => webViewRef.current?.goForward(),
    reload: () => webViewRef.current?.reload(),
    stopLoading: () => webViewRef.current?.stopLoading(),
  }));

  // Listen for dimension changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });

    return () => subscription?.remove();
  }, []);

  // Inject viewport and scaling fixes when page loads
  useEffect(() => {
    if (webViewRef.current && isActive) {
      const timeout = setTimeout(() => {
        const isMediaSite = isMediaHeavySite(tab.url);
        
        const viewportScript = `
          (function() {
            // Remove existing viewport meta tags
            const existingViewports = document.querySelectorAll('meta[name="viewport"]');
            existingViewports.forEach(vp => vp.remove());
            
            // Add proper viewport meta tag
            const viewport = document.createElement('meta');
            viewport.name = 'viewport';
            viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, minimum-scale=0.5, user-scalable=yes, viewport-fit=cover';
            document.head.appendChild(viewport);
            
            // Add CSS optimizations for media sites
            if (${isMediaSite}) {
              const style = document.createElement('style');
              style.textContent = \`${mediaCSSOptimizations}\`;
              document.head.appendChild(style);
            }
            
            // Force reflow
            document.documentElement.style.width = '100%';
            document.documentElement.style.overflow = 'auto';
            
            // Update window size for responsive design
            window.dispatchEvent(new Event('resize'));
          })();
        `;
        
        // Inject viewport script first
        webViewRef.current?.injectJavaScript(viewportScript);
        
        // Inject media optimization script if needed
        if (isMediaSite) {
          setTimeout(() => {
            webViewRef.current?.injectJavaScript(getMediaOptimizationScript(tab.url));
          }, 1000);
        }
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [isActive, tab.url, dimensions]);

  return (
    <View style={[styles.container, { display: isActive ? 'flex' : 'none' }]}>
      <WebView
        ref={webViewRef}
        source={{ uri: tab.url }}
        onNavigationStateChange={onNavigationStateChange}
        onLoadStart={onLoadStart}
        onLoadEnd={onLoadEnd}
        onError={onError}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={false}
        allowsBackForwardNavigationGestures={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        cacheEnabled={true}
        incognito={false}
        userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
        style={[styles.webView, { backgroundColor }]}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={true}
        decelerationRate={isMediaHeavySite(tab.url) ? "fast" : "normal"}
        bounces={false}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        automaticallyAdjustContentInsets={false}
        contentInsetAdjustmentBehavior="never"
        originWhitelist={['*']}
        allowsProtectedMedia={true}
        mixedContentMode="compatibility"
        pullToRefreshEnabled={true}
        onShouldStartLoadWithRequest={(request) => {
          return true;
        }}
        injectedJavaScript={`
          window.ReactNativeWebView.postMessage('dimensions:${dimensions.width}x${dimensions.height}');
          true;
        `}
        onMessage={(event) => {
          const data = event.nativeEvent.data;
          if (data.startsWith('dimensions:')) {
            // Handle dimension updates
            console.log('WebView received dimensions:', data);
          }
        }}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  webView: {
    flex: 1,
  },
});

CachedWebView.displayName = 'CachedWebView';

export default CachedWebView;
export type { CachedWebViewRef };