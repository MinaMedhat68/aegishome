import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChevronRight, House, Shield, ShoppingCart } from "lucide-react";
import { BundleProvider, useBundle } from "./context";
import { money, products, discountPercent } from "./bundle";
import { ProductCard } from "./ProductCard";
import { Summary } from "./Summary";
import "./style.css";

function Header() {
  const {
    summary: { count, total },
  } = useBundle();
  return (
    <header className="bg-linear-to-b from-navy to-[#17324a] text-white">
      <nav className="border-b border-white/10">
        <div className="wrap flex h-16 items-center justify-between sm:h-18">
          <a
            className="flex items-center tracking-wider text-xs font-bold sm:text-xl"
            href="#"
          >
            <span className="relative grid place-items-center text-[#9fcbd4] mr-1 sm:mr-2">
              <Shield className="size-6 sm:size-8" strokeWidth={1.6} />
              <span className="absolute text-[11px] sm:text-sm">A</span>
            </span>
            AEGIS<span className="font-normal text-[#b3d2dc]">HOME</span>
          </a>
          <a
            href="#bundle"
            className="flex items-center gap-1 sm:gap-2 rounded-full border border-white/15 bg-white/10 px-2 sm:px-4 py-2 text-xs sm:text-sm backdrop-blur-sm hover:bg-white/15"
            aria-live="polite"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Bundle:</span>
            {count} {count === 1 ? "item" : "items"}
            <span className="text-white/50">|</span>
            {money(total)}
          </a>
        </div>
      </nav>
      <div className="wrap py-8 sm:pt-6 sm:pb-11">
        <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-7">
          <House size={15} />
          <span className="sr-only">Home</span>
          <ChevronRight size={14} />
          AegisHome — Smart Security Bundle Builder
        </p>
        <div className="lg:w-[65%]">
          <h1 className="text-3xl sm:text-4xl xl:text-[40px] font-bold tracking-tight leading-tight">
            Build Your Smart Security Bundle
          </h1>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-200">
            Save {discountPercent}% when you build your custom home security
            system. Choose devices, colors, and quantities.
          </p>
        </div>
      </div>
    </header>
  );
}
function App() {
  return (
    <BundleProvider>
      <Header />
      <main className="wrap grid lg:grid-cols-12 gap-8 pt-6 lg:pt-10 pb-16">
        <section
          aria-label="Security devices"
          className="grid lg:col-span-8 lg:grid-cols-2 gap-6"
        >
          {products.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </section>
        <Summary />
      </main>
    </BundleProvider>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
