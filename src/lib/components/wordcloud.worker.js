// wordcloud2 uses the DOM to allocate scratch canvases and schedule the
// next word. Keep its canvas-only adapter inside this dedicated worker.
const channel = new MessageChannel();
let nextWord;
channel.port1.onmessage = () => nextWord?.();
globalThis.window = {
  setImmediate(fn) {
    nextWord = fn;
    channel.port2.postMessage(null);
  },
  clearImmediate() {
    nextWord = undefined;
  },
};
globalThis.document = {
  createElement(tag) {
    if (tag !== "canvas") throw new Error("Expected a canvas");
    const canvas = new OffscreenCanvas(300, 150);
    canvas.setAttribute = (name, size) => {
      if (name === "width" || name === "height") canvas[name] = Number(size);
    };
    return canvas;
  },
};

self.onmessage = async ({ data: { width, height, options } }) => {
  try {
    const [{ default: draw }, font] = await Promise.all([
      import("wordcloud"),
      new FontFace("Anton", "url(/fonts/anton-v27-latin.woff2)").load(),
    ]);
    self.fonts.add(font);
    const surface = new OffscreenCanvas(width, height);
    surface.tagName = "CANVAS";
    // A snapshot preserves the accumulated cloud. The page keeps its real
    // canvas so a failed worker can fall back even after the first frame.
    let lastFrame = -Infinity;
    const paint = async (done) => {
      lastFrame = performance.now();
      try {
        const bitmap = await createImageBitmap(surface);
        self.postMessage({ bitmap, done }, [bitmap]);
      } catch {
        self.postMessage({ failed: true });
      }
    };
    surface.addEventListener("wordclouddrawn", ({ detail }) => {
      if (detail.drawn && performance.now() - lastFrame > 80) paint(false);
    });
    surface.addEventListener("wordcloudstop", () => paint(true));
    draw(surface, options);
  } catch {
    self.postMessage({ failed: true });
  }
};
