// YouTube-specific ad blocker content script

(function() {
  'use strict';

  console.log('YouTube Ad Blocker activated');

  // YouTube ad selectors
  const youtubeAdSelectors = [
    // Video ads
    '.video-ads',
    '.ytp-ad-module',
    '.ytp-ad-overlay-container',
    '.ytp-ad-text-overlay',
    '.ytp-ad-image-overlay',
    '.ytp-ad-player-overlay',
    '.ytp-ad-progress-list',
    'ytd-promoted-sparkles-web-renderer',
    'ytd-promoted-video-renderer',
    'ytd-compact-promoted-video-renderer',
    'ytd-promoted-sparkles-text-search-renderer',
    
    // Banner ads
    '#masthead-ad',
    '.ytd-display-ad-renderer',
    'ytd-display-ad-renderer',
    'ytd-statement-banner-renderer',
    'ytd-banner-promo-renderer',
    'ytd-in-feed-ad-layout-renderer',
    'ytd-ad-slot-renderer',
    '.ytd-merch-shelf-renderer',
    
    // Sidebar/feed ads
    'ytd-action-companion-ad-renderer',
    'ytd-watch-next-secondary-results-renderer .ytd-compact-promoted-item-renderer',
    '#player-ads',
    
    // Overlay ads
    '.ytp-ad-overlay-close-button',
    '.ytp-ad-overlay-container',
    '.ytp-ce-element',
    
    // Sponsored content
    '[id^="player-ads"]',
    '[class*="ad-showing"]',
    '[class*="ad-interrupting"]'
  ];

  // Common ad selectors (fallback)
  const generalAdSelectors = [
    'iframe[src*="doubleclick"]',
    'iframe[src*="googlesyndication"]',
    'iframe[src*="googleadservices"]',
    'ins.adsbygoogle'
  ];

  const allSelectors = [...youtubeAdSelectors, ...generalAdSelectors];

  // Skip button auto-clicker
  function clickSkipButton() {
    const skipButtons = [
      '.ytp-ad-skip-button',
      '.ytp-ad-skip-button-modern',
      '.ytp-skip-ad-button',
      'button.ytp-ad-skip-button'
    ];

    skipButtons.forEach(selector => {
      const button = document.querySelector(selector);
      if (button && button.offsetParent !== null) {
        console.log('Auto-clicking skip button');
        button.click();
      }
    });
  }

  // Remove ad elements
  // Remove ad elements
  function removeAds() {
    let blockedCount = 0;
    
    allSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        // Safety check: don't remove the video player itself
        if (el && el.parentNode && !el.classList.contains('html5-video-player') && el.tagName !== 'VIDEO') {
          el.style.display = 'none';
          el.remove();
          blockedCount++;
        }
      });
    });
    // Auto-click skip button
    clickSkipButton();

    // Speed up video if ad is playing
    const video = document.querySelector('video');
    if (video) {
      const player = document.querySelector('.html5-video-player');
      
      // Check if ad is playing
      if (player && player.classList.contains('ad-showing')) {
        video.muted = true;
        video.playbackRate = 16; // Max speed
        video.currentTime = video.duration || 999; // Skip to end
        
        // Try to skip
        setTimeout(clickSkipButton, 100);
        blockedCount++;
      } else if (player && !player.classList.contains('ad-showing')) {
        // Reset to normal if no ad
        video.muted = false;
        if (video.playbackRate > 2) {
          video.playbackRate = 1;
        }
      }
    }

    if (blockedCount > 0) {
      chrome.runtime.sendMessage({ 
        action: 'adBlocked', 
        count: blockedCount 
      }).catch(() => {});
    }
  }

  // Block ad requests by intercepting
  function blockAdScripts() {
    // Override ad-related functions
    if (window.fetch) {
      const originalFetch = window.fetch;
      window.fetch = function(...args) {
        const url = args[0];
        if (typeof url === 'string') {
          if (url.includes('/ads') || 
              url.includes('/pagead') || 
              url.includes('doubleclick') ||
              url.includes('googlesyndication') ||
              url.includes('get_midroll') ||
              url.includes('ad_') ||
              url.includes('_ad')) {
            console.log('Blocked ad request:', url);
            return Promise.reject('Blocked by YouTube Ad Blocker');
          }
        }
        return originalFetch.apply(this, args);
      };
    }
  }

  // Initial run
  removeAds();
  blockAdScripts();

  // Watch for dynamically added ads
  const observer = new MutationObserver((mutations) => {
    removeAds();
  });

  // Start observing
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Continuous monitoring for ads
  setInterval(() => {
    removeAds();
  }, 1000);

  // Auto-click skip button check
  setInterval(clickSkipButton, 500);

  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    observer.disconnect();
  });

  console.log('YouTube Ad Blocker content script loaded');
})();
