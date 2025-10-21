export function setupRandomizer() {
    const randomColor = document.getElementById('randomColor');
    randomColor.addEventListener('click', () => {
      document.querySelectorAll('*').forEach(el => {
        if (Math.random() > 0.7)
          el.style.backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        if (Math.random() > 0.6)
          el.style.color = '#' + Math.floor(Math.random() * 16777215).toString(16);
        if (Math.random() > 0.9)
          el.style.transform = `skew(${Math.random() * 40 - 20}deg)`;
      });
    });
  }
  