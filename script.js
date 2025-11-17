let timer;
    let isRunning = false;
    let milliSeconds = 0, seconds = 0, minutes = 0;

    function updateDisplay() {
      let m = minutes < 10 ? "0" + minutes : minutes;
      let s = seconds < 10 ? "0" + seconds : seconds;
      let ms = milliSeconds < 10 ? "0" + milliSeconds : milliSeconds;
      document.getElementById("display").innerText = `${m}:${s}:${ms}`;
    }

    function start() {
      if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
          milliSeconds++;
          if (milliSeconds === 100) {
            milliSeconds = 0;
            seconds++;
          }
          if (seconds === 60) {
            seconds = 0;
            minutes++;
          }
          updateDisplay();
        }, 10);
      }
    }

    function stop() {
      clearInterval(timer);
      isRunning = false;
    }

    function reset() {
      clearInterval(timer);
      isRunning = false;
      milliSeconds = 0;
      seconds = 0;
      minutes = 0;
      updateDisplay();
    }