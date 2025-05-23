function createPopup(message, type) {
  const popup = document.createElement('div');
  popup.textContent = `BrowseSafe: ${message}`;
  popup.style.position = 'fixed';
  //positioning
  popup.style.bottom = '20px';
  popup.style.left = '20px';
  popup.style.zIndex = '10000';
  popup.style.borderRadius = '8px';
  popup.style.padding = '12px 20px';
  popup.style.fontFamily = 'Segoe UI';
  popup.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  popup.style.transition = 'opacity 0.3s ease-in-out';

  // Style based on type
  if (type === 'safe') {
    popup.style.backgroundColor = '#d4edda';
    popup.style.color = '#155724';
    popup.style.border = '1px solid #c3e6cb';
  } else if (type === 'unsafe') {
    popup.style.backgroundColor = '#f8d7da';
    popup.style.color = '#721c24';
    popup.style.border = '1px solid #f5c6cb';
  } else if (type === 'warning') {
    // Default: alert
    popup.style.backgroundColor = '#fff3cd';
    popup.style.color = '#856404';
    popup.style.border = '1px solid #ffeeba';
  } 

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.style.opacity = '0';
    setTimeout(() => popup.remove(), 500);
  }, 4000);
}

// Function to detect homoglyphs and invisibles
// punycode.js is loaded
function decodeDomain(domain) {
  return domain
    .split('.')
    .map(part => part.startsWith('xn--') ? punycode.toUnicode(part) : part)
    .join('.');
}

// Detect homoglyphs and invisible characters
function containsHomoglyphsOrInvisibles(domain) {
  const homoglyphRegex = /[\u0370-\u03FF\u0400-\u04FF]/; // Greek & Cyrillic
  const invisibleRegex = /[\u200B\u200C\u200D\u2060\uFEFF\u202D\u202E]/;

  return {
    hasHomoglyphs: homoglyphRegex.test(domain),
    hasInvisibles: invisibleRegex.test(domain)
  };
}

// Google Safe Browsing API call
async function checkIfUrlIsSafe(url) {
  const API_KEY = 'YOUR_API_KEY'; // Replace with actual key

  const body = {
    client: {
      clientId: "browseSafe",
      clientVersion: "1.0"
    },
    threatInfo: {
      threatTypes: ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE"],
      platformTypes: ["ANY_PLATFORM"],
      threatEntryTypes: ["URL"],
      threatEntries: [{ url }]
    }
  };

  try {
    const response = await fetch(`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${API_KEY}`, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();
    return !data.matches || data.matches.length === 0;

  } catch (error) {
    console.error("BrowseSafe API Error:", error);
    return false; // Treat as unsafe on failure
  }
}

// --- Main logic ---
(async () => {
  const url = window.location.href;
  const rawDomain = new URL(url).hostname;
  const unicodeDomain = decodeDomain(rawDomain);
  const result = containsHomoglyphsOrInvisibles(unicodeDomain);
  const isHTTPS = window.location.protocol === 'https:';

  if (!isHTTPS) {
    createPopup("This site is using HTTP — your connection may not be secure.", 'warning');
  }

  if (result.hasHomoglyphs) {
    createPopup("Suspicious domain — contains IDN homoglyphs.", 'warning');
  }

  if (result.hasInvisibles) {
    createPopup("Suspicious domain — contains invisible or non-breaking characters.", 'warning');
  }

  if (isHTTPS && !result.hasHomoglyphs && !result.hasInvisibles) {
    const isSafe = await checkIfUrlIsSafe(url);
    createPopup(isSafe ? "This site appears safe." : "Warning: This site may be dangerous.", isSafe ? 'safe' : 'unsafe');
  }
})();