// Background script for theme-aware icon management

chrome.runtime.onInstalled.addListener(() => {
  console.log('MySQL Dark Theme extension installed');
  updateIconBasedOnTheme();
});

// Listen for theme changes (if supported by browser)
if (chrome.storage && chrome.storage.onChanged) {
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.browserTheme) {
      updateIconBasedOnTheme();
    }
  });
}

// Function to detect and update icon based on system theme
async function updateIconBasedOnTheme() {
  try {
    // Try to detect system theme through various methods
    const isDarkTheme = await detectDarkTheme();
    
    // Update icon paths based on theme
    const iconPaths = {
      "16": `icons/icon16.svg`,
      "48": `icons/icon48.svg`, 
      "128": `icons/icon128.svg`
    };
    
    // Set the icon
    if (chrome.action && chrome.action.setIcon) {
      chrome.action.setIcon({
        path: iconPaths
      });
    }
    
    // Store theme preference
    if (chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ 
        browserTheme: isDarkTheme ? 'dark' : 'light',
        lastThemeCheck: Date.now()
      });
    }
  } catch (error) {
    console.log('Theme detection not available, using default icons');
  }
}

// Detect if system is using dark theme
async function detectDarkTheme() {
  // Method 1: Check if we can access media query
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  
  // Method 2: Check stored preference
  if (chrome.storage && chrome.storage.local) {
    try {
      const result = await chrome.storage.local.get(['browserTheme']);
      if (result.browserTheme) {
        return result.browserTheme === 'dark';
      }
    } catch (error) {
      console.log('Could not access storage');
    }
  }
  
  // Method 3: Default to light theme
  return false;
}

// Listen for tab updates to potentially refresh icon
chrome.tabs.onActivated.addListener(() => {
  updateIconBasedOnTheme();
});

// Periodically check for theme changes (every 30 seconds)
setInterval(updateIconBasedOnTheme, 30000);