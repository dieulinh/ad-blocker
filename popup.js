document.addEventListener('DOMContentLoaded', () => {
  const toggleSwitch = document.getElementById('toggleSwitch');
  const statusLabel = document.getElementById('statusLabel');
  const blockedCountElement = document.getElementById('blockedCount');
  const resetBtn = document.getElementById('resetBtn');

  // Load current stats
  loadStats();

  // Toggle ad blocker
  toggleSwitch.addEventListener('change', () => {
    const isEnabled = toggleSwitch.checked;
    
    chrome.runtime.sendMessage({
      action: 'toggleAdBlocker',
      enabled: isEnabled
    }, (response) => {
      updateStatus(isEnabled);
    });
  });

  // Reset counter
  resetBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'resetStats' }, (response) => {
      if (response.success) {
        blockedCountElement.textContent = '0';
        animateNumber(0);
      }
    });
  });

  // Load stats from background
  function loadStats() {
    chrome.runtime.sendMessage({ action: 'getStats' }, (response) => {
      if (response) {
        animateNumber(response.blockedCount || 0);
        toggleSwitch.checked = response.isEnabled !== false;
        updateStatus(response.isEnabled !== false);
      }
    });
  }

  // Update status label
  function updateStatus(enabled) {
    if (enabled) {
      statusLabel.textContent = 'Protection Enabled';
      statusLabel.style.color = '#28a745';
    } else {
      statusLabel.textContent = 'Protection Disabled';
      statusLabel.style.color = '#dc3545';
    }
  }

  // Animate number counting
  function animateNumber(target) {
    const duration = 500;
    const start = parseInt(blockedCountElement.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
        blockedCountElement.textContent = target;
        clearInterval(timer);
      } else {
        blockedCountElement.textContent = Math.floor(current);
      }
    }, 16);
  }

  // Listen for updates from background
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updateCount') {
      animateNumber(request.count);
    }
  });
});
