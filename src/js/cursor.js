export function setupCursor() {
    document.addEventListener('mousemove', e => {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position:fixed;
        left:${e.clientX - 6}px;
        top:${e.clientY - 6}px;
        width:12px;
        height:12px;
        border-radius:50%;
        pointer-events:none;
        z-index:99999;
        background:rgba(${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},${Math.floor(Math.random()*255)},0.9);
      `;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 1200);
    });
  }
  