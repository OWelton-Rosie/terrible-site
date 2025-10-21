export function setupModal() {
    const modal = document.getElementById('annoyingModal');
    const fakeClose = document.getElementById('fakeClose');
    const trapBtn = document.getElementById('trap');
    const agree = document.getElementById('agree');
    const decline = document.getElementById('decline');
    const earworm = document.getElementById('earworm');
  
    try { earworm.volume = 0.8; earworm.play().catch(() => {}); } catch {}
  
    setTimeout(() => { modal.hidden = false; modal.style.zIndex = 9999; }, 400);
  
    fakeClose.addEventListener('click', () => {
      modal.style.left = Math.random() * 80 + 'vw';
      modal.style.top = Math.random() * 80 + 'vh';
      modal.style.transform = `translate(-50%,-50%) rotate(${Math.random() * 30 - 15}deg)`;
    });
  
    trapBtn.addEventListener('click', () => {
      modal.hidden = false;
      setInterval(() => {
        if (Math.random() > 0.5) agree.style.display = 'none';
        else agree.style.display = 'inline-block';
      }, 800);
    });
  
    agree.addEventListener('click', () => { modal.hidden = true; try { earworm.pause(); } catch {} });
    decline.addEventListener('click', () => alert('Declined — still staying, sorry!'));
  }
  