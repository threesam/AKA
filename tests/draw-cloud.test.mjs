import assert from "node:assert/strict";
import { test } from "node:test";
import { drawCloud } from "../src/lib/components/draw-cloud.js";

test("replacing a cloud discards late frames and releases both workers", (t) => {
  const workers = [];
  const painted = [];
  const original = {
    Worker: globalThis.Worker,
    OffscreenCanvas: globalThis.OffscreenCanvas,
  };
  t.after(() => {
    for (const [name, value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[name];
      else globalThis[name] = value;
    }
  });
  globalThis.OffscreenCanvas = class {};
  globalThis.Worker = class {
    constructor() {
      workers.push(this);
    }
    postMessage(message) {
      this.message = message;
    }
    terminate() {
      this.terminated = true;
    }
    frame(done) {
      let released = false;
      const bitmap = { close: () => (released = true) };
      this.onmessage({ data: { bitmap, done } });
      assert.equal(released, true);
      return bitmap;
    }
  };
  const canvas = {
    width: 400,
    height: 300,
    getContext: () => ({ drawImage: (bitmap) => painted.push(bitmap) }),
  };
  const options = { list: [["art", 5]] };
  const cancel = drawCloud(canvas, options);
  assert.deepEqual(workers[0].message, { width: 400, height: 300, options });
  const first = workers[0].frame(false);
  cancel();
  assert.equal(workers[0].terminated, true);
  drawCloud(canvas, options);
  workers[0].frame(true);
  const last = workers[1].frame(true);
  assert.deepEqual(painted, [first, last]);
  assert.equal(workers[1].terminated, true);
});
