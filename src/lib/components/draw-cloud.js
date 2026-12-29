export function drawCloud(canvas, options) {
  let worker;
  let disposed = false;
  let fallback = false;

  async function drawOnPage() {
    if (disposed || fallback) return;
    fallback = true;
    worker?.terminate();
    const { default: draw } = await import("wordcloud");
    if (!disposed) draw(canvas, options);
  }

  if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") {
    drawOnPage();
  } else {
    try {
      worker = new Worker(new URL("./wordcloud.worker.js", import.meta.url), {
        type: "module",
      });
      worker.onerror = (event) => {
        event.preventDefault();
        drawOnPage();
      };
      worker.onmessage = ({ data: { bitmap, done, failed } }) => {
        if (failed) return drawOnPage();
        if (!disposed && !fallback)
          canvas.getContext("2d").drawImage(bitmap, 0, 0);
        bitmap.close();
        if (done) worker.terminate();
      };
      worker.postMessage({
        width: canvas.width,
        height: canvas.height,
        options,
      });
    } catch {
      drawOnPage();
    }
  }

  return () => {
    disposed = true;
    worker?.terminate();
    // Stop only this instance. WordCloud.stop() would interrupt the other cloud.
    if (fallback) canvas.dispatchEvent(new Event("wordcloudstart"));
  };
}
