// worker.js

var timerId;

self.onmessage = function (e) {
  switch (e.data.type) {
    case 'start':
      timer(e.data.time);
      break;
    case 'stop':
      clearInterval(timerId);
      break;
    default:
      console.log('Unknown command: ' + e.data);
  }
};

function timer(time) {
  timerId = setInterval(() => {
    self.postMessage({
      time: Date.now(),
    });
  }, time);
  console.log('Timmer worker started', timerId);
}

function stopTimer() {
  clearInterval(timerId);
  console.log('Timmer worker stoped', timerId);
}
