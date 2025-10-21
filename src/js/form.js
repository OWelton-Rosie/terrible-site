export function setupForm() {
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.addEventListener('click', () => {
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;
      setTimeout(() => {
        submitBtn.textContent = 'Oops, try again';
        submitBtn.disabled = false;
        const e = document.getElementById('email');
        if (e && e.value)
          document.querySelectorAll('p').forEach(p => p.textContent = `Thanks, ${e.value} — enjoy!`);
      }, 1500);
    });
  }
  