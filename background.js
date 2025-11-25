// YouTube ad blocker background service worker

let blockedCount = 0;
let isEnabled = true;

// YouTube-specific ad patterns to block
const adPatterns = [
  '*://*/ads/*',
  '*://*/ad/*',
  '*://*.doubleclick.net/*',
  '*://*.googlesyndication.com/*',
  '*://*.googleadservices.com/*',
  '*://pagead2.googlesyndication.com/*',
  '*://www.googletagmanager.com/*',
  '*://www.google-analytics.com/*',
  '*://static.doubleclick.net/*',
  // YouTube-specific ad URLs
  '*://www.youtube.com/api/stats/ads*',
  '*://www.youtube.com/get_video_info*',
  '*://www.youtube.com/ptracking*',
  '*://www.youtube.com/api/stats/qoe*',
  '*://s.youtube.com/api/stats/qoe*',
  '*://*.youtube.com/pagead/*',
  '*://*.youtube.com/pcs/activeview*',
  '*://*.youtube.com/api/stats/ads*',
  '*://*.googlevideo.com/*/ad*',
  '*://*.googlevideo.com/*/ads*',
  '*://youtube.com/get_midroll_info*'
];

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Ad Blocker installed');
  
  // Set initial state
  chrome.storage.local.set({ 
    isEnabled: true, 
    blockedCount: 0,
    whitelist: []
  });
  
  updateIcon(true);
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleAdBlocker') {
    isEnabled = request.enabled;
    updateIcon(isEnabled);
    chrome.storage.local.set({ isEnabled: isEnabled });
    sendResponse({ success: true });
  }
  
  if (request.action === 'getStats') {
    chrome.storage.local.get(['blockedCount', 'isEnabled'], (data) => {
      sendResponse({ 
        blockedCount: data.blockedCount || 0, 
        isEnabled: data.isEnabled !== false 
      });
    });
    return true; // Will respond asynchronously
  }
  
  if (request.action === 'resetStats') {
    blockedCount = 0;
    chrome.storage.local.set({ blockedCount: 0 });
    sendResponse({ success: true });
  }
  
  if (request.action === 'adBlocked') {
    blockedCount++;
    chrome.storage.local.set({ blockedCount: blockedCount });
  }
});

// Update icon based on enabled state
function updateIcon(enabled) {
  const iconPath = enabled ? 'icons/icon48.svg' : 'icons/icon-disabled.svg';
  chrome.action.setIcon({ path: iconPath });
  
  const title = enabled ? 'Ad Blocker (Active)' : 'Ad Blocker (Disabled)';
  chrome.action.setTitle({ title: title });
}

// Track blocked requests
chrome.webRequest.onBeforeRequest.addListener(
  function(details) {
    chrome.storage.local.get(['isEnabled'], (data) => {
      if (data.isEnabled !== false) {
        blockedCount++;
        chrome.storage.local.set({ blockedCount: blockedCount });
        
        // Send message to update popup if open
        chrome.runtime.sendMessage({ 
          action: 'updateCount', 
          count: blockedCount 
        }).catch(() => {}); // Ignore errors if popup is closed
      }
    });
    
    return { cancel: true };
  },
  { urls: adPatterns },
  ["blocking"]
);

console.log('YouTube Ad Blocker background script loaded');
