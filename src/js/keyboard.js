export function setupKeyboard() {
    const modal = document.getElementById('annoyingModal');
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') {
        modal.hidden = false;
        modal.style.borderColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
      }
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'w') {
        ev.preventDefault();
        alert('Nice try — not so fast!');
      }
    });
  }
  