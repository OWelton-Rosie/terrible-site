export function setupConfirmLoop() {
    setInterval(() => {
      if (confirm('Do you like this site?')) alert('We knew you would!');
      else alert('We will try to convince you...');
    }, 60000);
  }
  