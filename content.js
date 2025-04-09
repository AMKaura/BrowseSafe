function createPopup(message, type) {
  const popup = document.createElement('div');
  popup.textContent = `BrowseSafe: ${message}`;
  popup.style.position = 'fixed';
  popup.style.top = '20px';
  popup.style.right = '20px';
  popup.style.zIndex = '10000';
  popup.style.borderRadius = '8px';
  popup.style.padding = '12px 20px';
  popup.style.fontFamily = 'Segoe UI';//'Arial, sans-serif';
  popup.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  popup.style.transition = 'opacity 0.3s ease-in-out';

  // Style based on type: 'safe', 'unsafe', 'warning'
  if (type === 'safe') {
    popup.style.backgroundColor = '#d4edda';
    popup.style.color = '#155724';
    popup.style.border = '1px solid #c3e6cb';
  } else if (type === 'unsafe') {
    popup.style.backgroundColor = '#f8d7da';
    popup.style.color = '#721c24';
    popup.style.border = '1px solid #f5c6cb';
  } else if (type === 'warning') {
    popup.style.backgroundColor = '#fff3cd';
    popup.style.color = '#856404';
    popup.style.border = '1px solid #ffeeba';
  } else {
    //Glyphs
  }

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.style.opacity = '0';
    setTimeout(() => popup.remove(), 500);
  }, 4000);
}

// Safety logic
const isHTTPS = window.location.protocol === 'https:';

if (!isHTTPS) {
  createPopup("This site is using HTTP — your connection may not be secure.", 'warning');
} else {
  const isSafe = Math.random() > 0.5; // Placeholder logic
  createPopup(isSafe ? "Safe" : "Not Safe", isSafe ? 'safe' : 'unsafe');
}
