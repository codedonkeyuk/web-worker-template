self.onmessage = function (event) {
  const receivedText = event.data;

  self.postMessage(`Worker received: "${receivedText}" -> Hello World!`);
};
