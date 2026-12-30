import { selectVariant } from "../../bundle/utils/calculations";
import { useBundle } from "../../bundle/context/BundleContext";
import type { Product } from "../data/catalog";

export function VariantSelector({ product }: { product: Product }) {
  const { config, update } = useBundle();
  return (
    <fieldset className="mt-2">
      <legend className="text-xs text-secondary">
        Variants<span className="sr-only"> for {product.name}</span>:
      </legend>
      <div className="flex -ml-1.5">
        {product.variants.map((variant) => (
          <button
            key={variant.id}
            title={variant.label}
            aria-label={variant.label}
            aria-pressed={config.selectedVariants[product.id] === variant.id}
            className="group"
            onClick={() =>
              update((s) => selectVariant(s, product.id, variant.id))
            }
          >
            <span
              style={{ background: variant.color }}
              className="size-5 rounded-full border border-black/10 shadow-xs transition duration-200 group-hover:scale-110 group-aria-pressed:ring-2 group-aria-pressed:ring-navy group-aria-pressed:ring-offset-2"
            />
          </button>
        ))}
      </div>
    </fieldset>
  );
}
