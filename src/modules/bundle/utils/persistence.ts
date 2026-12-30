import { options, products } from "../../products/data/catalog";
import { initialConfiguration, type Configuration } from "./calculations";
const storageKey = "aegishome.bundle.v1";
export function saveBundle(state: Configuration) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
export function loadBundle() {
  const state = initialConfiguration();
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? "null",
    );
    if (
      !record(saved) ||
      !record(saved.bundle) ||
      !record(saved.selectedVariants)
    )
      return state;
    for (const product of products) {
      const row = saved.bundle[product.id];
      for (const { id } of options(product)) {
        if (saved.selectedVariants[product.id] === id)
          state.selectedVariants[product.id] = id;
        const qty = record(row) ? row[id] : undefined;
        if (
          typeof qty === "number" &&
          Number.isSafeInteger(qty) &&
          qty > 0 &&
          Number.isSafeInteger(qty * product.price * 100)
        ) {
          state.bundle[product.id] ??= {};
          state.bundle[product.id][id] = qty;
        }
      }
    }
  } catch {
    return initialConfiguration();
  }
  return state;
}
