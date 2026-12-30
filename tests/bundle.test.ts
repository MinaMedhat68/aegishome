import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initialConfiguration,
  selectVariant,
  incrementQuantity,
  decrementQuantity,
  getVariantQuantity,
  summarize,
  products,
  options,
} from "../src/bundle";
import { loadBundle, saveBundle } from "../src/persistence";
test("changing colors preserves each quantity and prices each line independently", () => {
  let s = initialConfiguration();
  for (let i = 0; i < 2; i++) s = incrementQuantity(s, "camera", "black");
  s = selectVariant(s, "camera", "blue");
  assert.equal(getVariantQuantity(s, "camera", "blue"), 0);
  s = incrementQuantity(s, "camera", "blue");
  s = selectVariant(s, "camera", "black");
  assert.equal(getVariantQuantity(s, "camera", "black"), 2);
  assert.deepEqual(
    summarize(s).lines.map((l) => l.amount),
    [19800, 9900],
  );
  s = incrementQuantity(s, "doorbell", "default");
  assert.equal(summarize(s).count, 4);
  assert.equal(summarize(s).total, 36210);
  for (let i = 0; i < 2; i++) s = decrementQuantity(s, "camera", "blue");
  assert.equal(getVariantQuantity(s, "camera", "blue"), 0);
  assert.equal(summarize(s).lines.length, 2);
});
test("all options and active selections survive storage, malformed data is ignored", () => {
  let raw = "";
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      setItem: (_: string, value: string) => {
        raw = value;
      },
      getItem: () => raw,
    },
  });
  let s = initialConfiguration();
  for (const p of products)
    for (const v of options(p)) {
      s = selectVariant(s, p.id, v.id);
      s = incrementQuantity(s, p.id, v.id);
    }
  assert.ok(saveBundle(s));
  assert.deepEqual(loadBundle(), s);
  raw = "invalid";
  assert.deepEqual(loadBundle(), initialConfiguration());
  raw = JSON.stringify({
    bundle: { camera: { black: -1, blue: 2, unknown: 4 } },
    selectedVariants: { camera: "missing" },
  });
  assert.equal(summarize(loadBundle()).count, 2);
  assert.equal(loadBundle().selectedVariants.camera, "black");
  Object.defineProperty(globalThis, "localStorage", {
    get() {
      throw Error("blocked");
    },
  });
  assert.equal(saveBundle(s), false);
  assert.deepEqual(loadBundle(), initialConfiguration());
});
