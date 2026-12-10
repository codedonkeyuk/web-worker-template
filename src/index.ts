function workerClient() {
  const worker = new Worker("/web-worker-template/web.worker.js");

  return async function send(text: string) {
    const { promise, resolve, reject } = Promise.withResolvers<string>();
    worker.onmessage = (e) => resolve(e.data);
    worker.onerror = (e) => reject(e);
    worker.postMessage(text);
    return promise;
  };
}

export default workerClient;
