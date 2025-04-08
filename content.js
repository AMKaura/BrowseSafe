document.addEventListener('DOMContentLoaded', () => {
    const note = document.createElement('div');
    note.textContent = 'BrowseSafe: This page has loaded.';
    note.style.position = 'fixed';
    note.style.top = '10px';
    note.style.left = '50%';
    note.style.transform = 'translateX(-50%)';
    note.style.backgroundColor = '#fffa';
    note.style.color = '#000';
    note.style.padding = '10px 20px';
    note.style.border = '1px solid #ccc';
    note.style.borderRadius = '10px';
    note.style.zIndex = 9999;
  
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 3000);
  });
  