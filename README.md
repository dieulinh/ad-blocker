# YouTube Ad Blocker Chrome Extension

A powerful YouTube ad blocker that removes all types of ads from YouTube and automatically skips unskippable ads.

## Features

- ✅ **Block all YouTube video ads** (pre-roll, mid-roll, post-roll)
- ✅ **Auto-skip unskippable ads** - Speeds through them at 16x speed
- ✅ **Auto-click skip button** when available
- ✅ **Remove banner ads** on YouTube
- ✅ **Block overlay ads** and annotations
- ✅ **Remove sponsored content** from feed
- ✅ **Real-time ad counter** - See how many ads blocked
- ✅ **Enable/disable toggle** - Easy on/off switch
- ✅ **Lightweight and fast** - No performance impact

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `/Users/linhnguyen/chrome-ad-blocker` folder
5. The extension will appear in your toolbar

## Usage

1. Navigate to YouTube.com
2. Watch videos without any ads!
3. Click the extension icon to see blocked ad count
4. Toggle protection on/off if needed

## How It Works

### Video Ads
- Detects when ads are playing
- Automatically mutes and speeds through them at 16x speed
- Auto-clicks skip button when available
- Removes ad containers from DOM

### Banner & Display Ads
- Removes all banner ads from YouTube pages
- Blocks sidebar promotional content
- Hides sponsored video recommendations

### Network Blocking
- Blocks ad requests at network level
- Prevents ad scripts from loading
- Intercepts fetch/XHR requests to ad servers

## Files Structure

```
chrome-ad-blocker/
├── manifest.json          # Extension configuration
├── background.js          # Background service worker
├── content.js            # Content script to remove ads
├── content.css           # CSS to hide ad elements
├── popup.html            # Extension popup UI
├── popup.css             # Popup styles
├── popup.js              # Popup logic
├── rules.json            # Declarative rules for blocking
├── icons/                # Extension icons
│   ├── icon16.svg
│   ├── icon48.svg
│   ├── icon128.svg
│   └── icon-disabled.svg
└── README.md             # This file
```

## What Gets Blocked

- Google Ads (DoubleClick, AdSense, AdServices)
- Tracking scripts
- Analytics (Google Analytics, etc.)
- Social media trackers (Facebook Pixel)
- Third-party ad networks (Outbrain, Taboola, etc.)
- Banner ads and pop-ups

## Privacy

This extension:
- Does NOT collect any user data
- Does NOT send data to external servers
- All blocking happens locally on your device
- Open source and transparent

## Permissions

- `webRequest`: To intercept and block ad requests
- `storage`: To save settings and blocked count
- `tabs`: To access current tab information
- `scripting`: To inject content scripts
- `<all_urls>`: To block ads on all websites

## Contributing

Feel free to modify and improve this extension for your needs!

## License

Free to use and modify.
