
import React from "react";
import ProductCard from "../atom/ProductCard";
import { Skeleton } from "../ui/skeleton";

function ProductsSection({
  title,
  id,
  products = [],
  loading = false,
}) {
  return (
    <section className="px-6 py-8">
      {/* Section Heading */}
      <h2
        id={id}
        className="mb-6 scroll-m-[100px] text-2xl font-semibold"
      >
        {title}
      </h2>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="flex gap-5 overflow-hidden pb-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="min-w-[220px] space-y-3 rounded-xl border p-3"
            >
              <Skeleton className="h-[220px] w-full rounded-lg" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      ) : !Array.isArray(products) || products.length === 0 ? (
        <div className="flex h-[250px] w-full items-center justify-center">
          <p className="text-gray-500">No products found.</p>
        </div>
      ) : (
        /* Actual Products */
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product._id || product.id || index}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductsSection;
