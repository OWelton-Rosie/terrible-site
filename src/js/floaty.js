export function setupFloaty() {
    setInterval(() => {
      document.querySelectorAll('.floaty').forEach(el => {
        el.style.left = Math.random() * 88 + 'vw';
        el.style.top = Math.random() * 88 + 'vh';
      });
    }, 900);
  }
  