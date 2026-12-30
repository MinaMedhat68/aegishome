import { Minus, Plus } from "lucide-react";
import {
  decrementQuantity,
  getVariantQuantity,
  incrementQuantity,
} from "../../bundle/utils/calculations";
import { useBundle } from "../../bundle/context/BundleContext";

export function QuantityStepper({ id, label }: { id: string; label: string }) {
  const { config, update } = useBundle();
  const key = config.selectedVariants[id];
  const quantity = getVariantQuantity(config, id, key);
  return (
    <div className="flex items-center rounded-lg border border-slate-200 text-navy shadow-xs">
      <button
        disabled={!quantity}
        aria-label={"Decrease " + label}
        onClick={() => update((s) => decrementQuantity(s, id, key))}
      >
        <Minus size={15} />
      </button>
      <output className="min-w-6 text-center text-sm font-semibold tabular-nums">
        {quantity}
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
