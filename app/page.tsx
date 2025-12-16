import CategorySidebar from "@/components/home/CategorySidebar";
import ProductCard from "@/components/home/ProductCard";
import { products } from "@/lib/data";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col gap-6">

        {/* Hero Banner Placeholder - Now at the top */}
        <div className="bg-gradient-to-r from-pink-500 to-red-600 text-white rounded-md p-8 md:p-12 mb-8 flex items-center justify-center shadow-sm">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Big Sale Is Coming!</h2>
            <p className="text-lg opacity-90 mb-6">Get up to 50% discount on Gadgets & Geart.</p>
            <button className="bg-white text-primary px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
              Shop Now
            </button>
          </div>
        </div>

        {/* Category Section (Horizontal) */}
        <CategorySidebar />

        {/* New Arrivals Section */}
        <section>
          <div className="flex items-center justify-between mb-4 border-b pb-2">
            <h2 className="text-xl font-bold text-gray-800">NEW ARRIVALS</h2>
            <a href="/new-arrivals" className="text-sm text-primary hover:underline">View All</a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
