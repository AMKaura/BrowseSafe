function createPopup(message, isSafe) {
  const popup = document.createElement('div');
  popup.textContent = `BrowseSafe: ${message}`;
  popup.style.position = 'fixed';
  popup.style.bottom = '20px';
  popup.style.right = '20px';
  popup.style.zIndex = '10000';
  popup.style.backgroundColor = isSafe ? '#d4edda' : '#f8d7da';
  popup.style.color = isSafe ? '#155724' : '#721c24';
  popup.style.border = '1px solid ' + (isSafe ? '#c3e6cb' : '#f5c6cb');
  popup.style.borderRadius = '8px';
  popup.style.padding = '12px 20px';
  popup.style.fontFamily = 'Arial, sans-serif';
  popup.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  popup.style.transition = 'opacity 0.3s ease-in-out';
  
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