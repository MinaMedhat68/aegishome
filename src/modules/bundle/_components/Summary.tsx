import { Bookmark, CircleCheck, ShoppingBag, X } from "lucide-react";
import { useRef } from "react";
import { discountPercent, money } from "../utils/calculations";
import { useBundle } from "../context/BundleContext";

function Breakdown() {
  const {
    summary: { lines, subtotal, discount, total },
  } = useBundle();
  return (
    <>
      {lines.length ? (
        <ul className="divide-y divide-slate-100">
          {lines.map(({ product, variant, quantity, unit, amount }) => (
            <li className="py-3" key={product.id + "/" + variant.id}>
              <p className="font-semibold">
                {product.name} — {variant.label}
              </p>
              <p className="mt-1 flex justify-between text-secondary">
                <span>
                  × {quantity} • {money(unit)} each
                </span>
                <span>{money(amount)}</span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-7 text-center text-secondary">
          <ShoppingBag
            className="mx-auto mb-3 text-slate-400"
            size={32}
            strokeWidth={1.5}
          />
          <p className="font-medium text-slate-700">Your bundle is empty</p>
          <p className="mt-1 text-[13px]">
            Use + to add a device to your bundle.
          </p>
        </div>
      )}
      <dl className="grid grid-cols-[1fr_auto] gap-y-2 border-t border-slate-200 pt-4 [&_dd]:text-right tabular-nums">
        <dt>Subtotal</dt>
        <dd>{money(subtotal)}</dd>
        <dt>Bundle Discount ({discountPercent}%)</dt>
        <dd className="text-success">−{money(discount, true)}</dd>
        <dt className="font-bold text-lg">Total</dt>
        <dd className="font-bold text-lg text-success">{money(total, true)}</dd>
      </dl>
    </>
  );
}
export function Summary() {
  const { summary, save, status } = useBundle();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <aside
      id="bundle"
      tabIndex={-1}
      className="rounded-2xl bg-white border border-slate-100 shadow-xl p-6 text-sm lg:col-span-4 lg:-mt-40 lg:sticky lg:top-6 self-start scroll-mt-4"
    >
      <h2 className="text-xl font-bold tracking-tight mb-2">
        Your Custom Bundle
      </h2>
      <Breakdown />
      <button
        className="action border border-slate-300 hover:bg-slate-50 mt-6"
        onClick={save}
      >
        <Bookmark size={17} />
        Save System for Later
      </button>
      <div role="status">
        {status === "saved" && (
          <p className="flex justify-center items-center gap-1 mt-3 text-success text-xs">
            <CircleCheck size={15} />
            Saved to local storage!
          </p>
        )}
        {status === "failed" && (
          <p className="text-red-700 mt-2">
            Couldn’t save. Check your browser storage settings.
          </p>
        )}
      </div>
      <button
        className="action primary mt-4"
        disabled={!summary.count}
        onClick={() => dialog.current?.showModal()}
      >
        Proceed to Checkout
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="checkout"
        className="m-auto w-[min(92%,420px)] rounded-2xl p-6 text-slate-900 backdrop:bg-slate-950/50"
      >
        <div className="flex items-center justify-between">
          <h2 id="checkout" className="font-bold text-xl">
            Checkout review
          </h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
        </div>
        <Breakdown />
        <p className="my-4 text-secondary">
          Preview only. Payments and ordering are unavailable.
        </p>
        <button
          className="action primary"
          onClick={() => dialog.current?.close()}
        >
          Return to builder
        </button>
      </dialog>
    </aside>
  );
}
