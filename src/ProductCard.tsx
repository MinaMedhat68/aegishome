import { Minus, Plus } from "lucide-react";
import {
  decrementQuantity,
  getVariantQuantity,
  incrementQuantity,
  money,
  selectVariant,
  type Product,
} from "./bundle";
import { useBundle } from "./context";

function QuantityStepper({ id, label }: { id: string; label: string }) {
  const { config, update } = useBundle();
  const key = config.selectedVariants[id];
  const qty = getVariantQuantity(config, id, key);
  return (
    <div className="flex items-center rounded-lg border border-slate-200 text-navy shadow-xs">
      <button
        disabled={!qty}
        aria-label={"Decrease " + label}
        onClick={() => update((s) => decrementQuantity(s, id, key))}
      >
        <Minus size={15} />
      </button>
      <output className="min-w-6 text-center text-sm font-semibold tabular-nums">
        {qty}
      </output>
      <button
        aria-label={"Increase " + label}
        onClick={() => update((s) => incrementQuantity(s, id, key))}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}

function VariantSelector({ product }: { product: Product }) {
  const { config, update } = useBundle();
  return (
    <fieldset className="mt-2">
      <legend className="text-xs text-secondary">
        Variants<span className="sr-only"> for {product.name}</span>:
      </legend>
      <div className="flex -ml-1.5">
        {product.variants.map((v) => (
          <button
            key={v.id}
            title={v.label}
            aria-label={v.label}
            aria-pressed={config.selectedVariants[product.id] === v.id}
            className="group"
            onClick={() => update((s) => selectVariant(s, product.id, v.id))}
          >
            <span
              style={{ background: v.color }}
              className="size-5 rounded-full border border-black/10 shadow-xs transition duration-200 group-hover:scale-110 group-aria-pressed:ring-2 group-aria-pressed:ring-navy group-aria-pressed:ring-offset-2"
            />
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ProductCard({ product: p }: { product: Product }) {
  const { config } = useBundle();
  const variant = p.variants.find(
    (v) => v.id === config.selectedVariants[p.id],
  );
  return (
    <article className="card p-5 transition-shadow duration-200 hover:shadow-lg">
      <div className="product flex gap-4">
        <img
          src={p.image}
          alt={p.name}
          width="112"
          height="112"
          className="size-28 shrink-0 rounded-xl bg-linear-to-br from-slate-50 to-[#e9ecf0] object-contain"
        />
        <div className="flex flex-1 flex-col">
          <h2 className="font-semibold leading-tight tracking-tight">
            {p.name}
          </h2>
          {variant ? (
            <VariantSelector product={p} />
          ) : (
            <div className="text-xs text-secondary">
              <p className="mt-2">{p.description}</p>
              <p className="mt-4">No variants</p>
            </div>
          )}
          <div className="mt-auto flex items-center justify-between gap-1 pt-2 flex-wrap">
            <strong className="text-lg">{money(p.price * 100)}</strong>
            <QuantityStepper
              id={p.id}
              label={[p.name, variant?.label].filter(Boolean).join(" ")}
            />
          </div>
        </div>
      </div>
      <ul className="mt-4 list-disc space-y-1 pl-4 text-[13px] leading-5 text-secondary marker:text-slate-400">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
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
