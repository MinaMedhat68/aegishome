import { Header } from "./components/Header";
import { BundleProvider } from "./modules/bundle/context/BundleContext";
import { Summary } from "./modules/bundle/_components/Summary";
import { ProductCard } from "./modules/products/_components/ProductCard";
import { products } from "./modules/products/data/catalog";

export function App() {
  return (
    <BundleProvider>
      <Header />
      <main className="wrap grid lg:grid-cols-12 gap-8 pt-6 lg:pt-10 pb-16">
        <section
          aria-label="Security devices"
          className="grid lg:col-span-8 lg:grid-cols-2 gap-6"
        >
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </section>
        <Summary />
      </main>
    </BundleProvider>
  );
}
