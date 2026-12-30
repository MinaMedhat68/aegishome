import products from "./products.json";
export { products };
export type Product = (typeof products)[number];

export const options = (product: Product) =>
  product.variants.length
    ? product.variants
    : [{ id: "default", label: "Default", color: "" }];
