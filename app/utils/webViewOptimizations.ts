/**
 * WebView performance optimization utilities
 */

/**
 * Preloads common resources to improve performance
 */
export const preloadCommonResources = () => {
  // Common DNS prefetching
  const commonDomains = [
    'www.google.com',
    'www.youtube.com',
    'www.facebook.com',
    'www.twitter.com',
    'www.instagram.com',
    'www.linkedin.com',
    'github.com',
    'stackoverflow.com',
  ];

  // This would be implemented in a real browser with DNS prefetching
  // For now, we'll just log the optimization
  console.log('Preloading DNS for common domains:', commonDomains);
};

/**
 * Optimized WebView injection script for better performance
 */
export const performanceInjectionScript = `
(function() {
  // Disable some resource-heavy features for better performance
  if (window.navigator) {
    // Disable web notifications for performance
    if ('serviceWorker' in navigator) {
      // Only register service workers if they're essential
      const originalRegister = navigator.serviceWorker.register;
      navigator.serviceWorker.register = function(...args) {
        console.log('Service worker registration intercepted');
        return Promise.reject('Service worker disabled for performance');
      };
    }
  }

  // Optimize image loading
  document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
    });

    // Add performance observer for monitoring
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'navigation') {
            console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart);
          }
        }
      });
      observer.observe({entryTypes: ['navigation']});
    }
  });

  // Optimize video elements
  document.addEventListener('DOMContentLoaded', function() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      video.setAttribute('preload', 'metadata');
    });
  });

  // Add viewport meta tag if missing (for better mobile rendering)
  if (!document.querySelector('meta[name="viewport"]')) {
    const viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
    document.head.appendChild(viewport);
  }

  // Optimize scrolling performance
  document.documentElement.style.scrollBehavior = 'auto';
  
  // Reduce motion for better performance if user prefers
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    const allElements = document.querySelectorAll('*');
    allElements.forEach(el => {
      el.style.animationDuration = '0.01ms !important';
      el.style.animationIterationCount = '1 !important';
      el.style.transitionDuration = '0.01ms !important';
    });
  }
})();
`;

/**
 * Additional CSS injection for better rendering
 */
export const performanceCSSInjection = `
/* Performance optimizations */
* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Optimize scrolling */
html {
  scroll-behavior: auto !important;
  overflow-x: hidden;
}

/* Optimize images */
img {
  image-rendering: optimizeQuality;
  max-width: 100%;
  height: auto;
}

/* Optimize animations */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Better touch targets */
button, a, input, select, textarea {
  min-height: 44px;
  min-width: 44px;
}

/* Optimize text rendering */
body {
  text-rendering: optimizeSpeed;
  -webkit-text-size-adjust: 100%;
  -ms-text-size-adjust: 100%;
}
`;