export function setupClipboardBlock() {
    document.addEventListener('copy', e => {
      try {
        e.clipboardData.setData('text/plain', 'NO COPYING!');
        e.preventDefault();
        alert('Copy disabled here.');
      } catch {}
    });
  }
  