import products from "./products.json";
export { products };
export type Product = (typeof products)[number];
export type Configuration = {
  bundle: Record<string, Record<string, number>>;
  selectedVariants: Record<string, string>;
};
export const discountPercent = 15;
export const options = (product: Product) =>
  product.variants.length
    ? product.variants
    : [{ id: "default", label: "Default", color: "" }];
export function initialConfiguration(): Configuration {
  return {
    bundle: {},
    selectedVariants: Object.fromEntries(
      products.map((p) => [p.id, options(p)[0].id]),
    ),
  };
}
export function getVariantQuantity(
  state: Configuration,
  id: string,
  key: string,
) {
  return state.bundle[id]?.[key] ?? 0;
}
export function updateVariantQuantity(
  state: Configuration,
  id: string,
  key: string,
  value: number,
) {
  if (!Number.isSafeInteger(value)) return state;
  return {
    ...state,
    bundle: {
      ...state.bundle,
      [id]: { ...state.bundle[id], [key]: Math.max(0, value) },
    },
  };
}
export const incrementQuantity = (s: Configuration, id: string, key: string) =>
  updateVariantQuantity(s, id, key, getVariantQuantity(s, id, key) + 1);
export const decrementQuantity = (s: Configuration, id: string, key: string) =>
  updateVariantQuantity(s, id, key, getVariantQuantity(s, id, key) - 1);
export const selectVariant = (s: Configuration, id: string, key: string) => ({
  ...s,
  selectedVariants: { ...s.selectedVariants, [id]: key },
});
export function getTotalQuantity(state: Configuration) {
  return Object.values(state.bundle)
    .flatMap((row) => Object.values(row))
    .reduce((a, b) => a + b, 0);
}
export function summarize(state: Configuration) {
  const lines = products.flatMap((product) =>
    options(product).flatMap((variant) => {
      const quantity = getVariantQuantity(state, product.id, variant.id);
      const unit = Math.round(product.price * 100);
      return quantity > 0
        ? [{ product, variant, quantity, unit, amount: quantity * unit }]
        : [];
    }),
  );
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  return {
    lines,
    subtotal,
    discount,
    total: subtotal - discount,
    count: getTotalQuantity(state),
  };
}
export const money = (cents: number, full = false) =>
  "$" + (cents / 100).toFixed(full || cents % 100 ? 2 : 0);
