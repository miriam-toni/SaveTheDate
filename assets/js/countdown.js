const eventDate = new Date(2027, 6, 31, 13, 30, 0);
    const countdownValues = {
      days: document.querySelector('[data-countdown="days"]'),
      hours: document.querySelector('[data-countdown="hours"]'),
      minutes: document.querySelector('[data-countdown="minutes"]'),
      seconds: document.querySelector('[data-countdown="seconds"]')
    };

    function updateCountdown() {
      const totalSeconds = Math.max(0, Math.floor((eventDate.getTime() - Date.now()) / 1000));
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      countdownValues.days.textContent = String(days);
      countdownValues.hours.textContent = String(hours).padStart(2, "0");
      countdownValues.minutes.textContent = String(minutes).padStart(2, "0");
      countdownValues.seconds.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
