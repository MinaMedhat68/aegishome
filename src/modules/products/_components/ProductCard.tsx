import { money } from "../../bundle/utils/calculations";
import { useBundle } from "../../bundle/context/BundleContext";
import type { Product } from "../data/catalog";
import { QuantityStepper } from "./QuantityStepper";
import { VariantSelector } from "./VariantSelector";

export function ProductCard({ product }: { product: Product }) {
  const { config } = useBundle();
  const variant = product.variants.find(
    (option) => option.id === config.selectedVariants[product.id],
  );
  return (
    <article className="card p-5 transition-shadow duration-200 hover:shadow-lg">
      <div className="product flex gap-4">
        <img
          src={product.image}
          alt={product.name}
          width="112"
          height="112"
          className="size-28 shrink-0 rounded-xl bg-linear-to-br from-slate-50 to-[#e9ecf0] object-contain"
        />
        <div className="flex flex-1 flex-col">
          <h2 className="font-semibold leading-tight tracking-tight">
            {product.name}
          </h2>
          {variant ? (
            <VariantSelector product={product} />
          ) : (
            <div className="text-xs text-secondary">
              <p className="mt-2">{product.description}</p>
              <p className="mt-4">No variants</p>
            </div>
          )}
          <div className="mt-auto flex items-center justify-between gap-1 pt-2 flex-wrap">
            <strong className="text-lg">{money(product.price * 100)}</strong>
            <QuantityStepper
              id={product.id}
              label={[product.name, variant?.label].filter(Boolean).join(" ")}
            />
          </div>
        </div>
      </div>
      <ul className="mt-4 list-disc space-y-1 pl-4 text-[13px] leading-5 text-secondary marker:text-slate-400">
        {product.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {variant && (
        <p
          className="mt-3 w-fit rounded-md bg-slate-100 px-2 py-1 text-xs text-secondary"
          aria-live="polite"
        >
          Variant:{" "}
          <span className="font-medium text-slate-800">{variant.label}</span>
        </p>
      )}
    </article>
  );
}
