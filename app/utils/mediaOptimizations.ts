/**
 * Performance optimizations for media-heavy websites
 */

/**
 * Checks if a URL is for a media-heavy site that needs special optimization
 */
export const isMediaHeavySite = (url: string): boolean => {
  const mediaHeavyDomains = [
    'youtube.com',
    'youtu.be',
    'vimeo.com',
    'twitch.tv',
    'netflix.com',
    'hulu.com',
    'instagram.com',
    'tiktok.com',
    'facebook.com',
    'twitter.com',
  ];
  
  return mediaHeavyDomains.some(domain => url.includes(domain));
};

/**
 * JavaScript to optimize media-heavy sites
 */
export const getMediaOptimizationScript = (url: string) => `
(function() {
  // Only run optimization for media-heavy sites
  const currentUrl = window.location?.href || '';
  const mediaHeavyDomains = [
    'youtube.com',
    'youtu.be', 
    'vimeo.com',
    'twitch.tv',
    'netflix.com',
    'hulu.com',
    'instagram.com',
    'tiktok.com',
    'facebook.com',
    'twitter.com',
  ];
  
  const isMediaSite = mediaHeavyDomains.some(domain => currentUrl.includes(domain));
  
  if (!isMediaSite) return;
  
  console.log('Applying media optimizations...');
  
  // Optimize video elements
  function optimizeVideos() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
      // Reduce quality for better performance
      video.setAttribute('preload', 'metadata');
      
      // Limit resolution if possible
      if (video.videoWidth > 1920) {
        video.style.maxWidth = '1920px';
        video.style.height = 'auto';
      }
      
      // Pause videos that are not in viewport
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        });
      });
      observer.observe(video);
    });
  }
  
  // Optimize images for better loading
  function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
      
      // Reduce large images
      if (img.naturalWidth > 1920) {
        img.style.maxWidth = '1920px';
        img.style.height = 'auto';
      }
    });
  }
  
  // Reduce animations for performance
  function reduceAnimations() {
    const style = document.createElement('style');
    style.textContent = \`
      * {
        animation-duration: 0.3s !important;
        transition-duration: 0.3s !important;
      }
      
      .animated, .animate {
        animation-duration: 0.3s !important;
      }
      
      /* YouTube specific optimizations */
      ytd-watch-flexy[theater] #player-theater-container {
        will-change: auto !important;
      }
      
      /* Reduce resource-heavy effects */
      [class*="blur"], [style*="blur"] {
        filter: none !important;
      }
      
      /* Optimize scrolling */
      * {
        scroll-behavior: auto !important;
      }
    \`;
    document.head.appendChild(style);
  }
  
  // Run optimizations
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      optimizeVideos();
      optimizeImages();
      reduceAnimations();
    });
  } else {
    optimizeVideos();
    optimizeImages();
    reduceAnimations();
  }
  
  // Re-run optimization for dynamically loaded content
  const observer = new MutationObserver(() => {
    optimizeVideos();
    optimizeImages();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // YouTube specific optimizations
  if (window.location.hostname.includes('youtube.com')) {
    // Disable autoplay for performance
    const urlParams = new URLSearchParams(window.location.search);
    if (!urlParams.has('autoplay')) {
      urlParams.set('autoplay', '0');
      const newUrl = window.location.pathname + '?' + urlParams.toString();
      if (newUrl !== window.location.pathname + window.location.search) {
        history.replaceState(null, '', newUrl);
      }
    }
    
    // Optimize YouTube player
    window.addEventListener('load', () => {
      setTimeout(() => {
        const player = document.querySelector('#movie_player');
        if (player) {
          // Set quality to auto for better performance
          try {
            player.setPlaybackQuality('auto');
          } catch (e) {
            console.log('Could not set YouTube quality');
          }
        }
      }, 2000);
    });
  }
})();
`;

/**
 * CSS optimizations for media-heavy sites
 */
export const mediaCSSOptimizations = `
/* Performance optimizations for media-heavy sites */
video {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

img {
  max-width: 100%;
  height: auto;
  image-rendering: optimizeSpeed;
}

/* Reduce GPU usage */
* {
  will-change: auto !important;
  transform3d: none !important;
}

/* Optimize scrolling performance */
body {
  scroll-behavior: auto !important;
  overflow-anchor: none;
}

/* Reduce motion for better performance */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* YouTube specific optimizations */
ytd-watch-flexy {
  contain: layout style paint;
}

.ytp-chrome-bottom {
  will-change: auto !important;
}

/* Optimize heavy CSS effects */
[style*="filter"], [class*="filter"] {
  filter: none !important;
}

[style*="backdrop-filter"], [class*="backdrop"] {
  backdrop-filter: none !important;
}
`;