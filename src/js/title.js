export function setupTitle() {
    let tcount = 0;
    setInterval(() => {
      document.title = tcount % 2 ? 'HEY LOOK!' : 'STOP SCROLLING — READ THIS';
      tcount++;
    }, 1200);
  }
  