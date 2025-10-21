export function setupPopup() {
    const popupBtn = document.getElementById('popup');
    popupBtn.addEventListener('click', () => {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => alert(`SURPRISE! (${i + 1})`), i * 500);
      }
      try {
        const win = window.open('', '_blank', 'width=300,height=200');
        win.document.write('<p>New window!</p>');
      } catch {}
    });
  }
  