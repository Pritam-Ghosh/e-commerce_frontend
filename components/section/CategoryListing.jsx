
"use client";

import React, { useMemo, useState } from "react";
import ProductCard from "@/components/atom/ProductCard";
import { products } from "../../data/products";
import { api, ENDPOINT } from "../../lib/api"
import { useParams } from 'next/navigation'
const categoryNames = {
  electronics: "Electronics",
  fashion: "Fashion",
  mobiles: "Mobiles",
  shoes: "Shoes",
};

function CategoryListing({ categorySlug }) {
  
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [inStockOnly, setInStockOnly] = useState(false);

  const handleGetProduct = async () => {
    try {
      const id = useParams()
      const resp = api.get(ENDPOINT.product, { id })
    } catch (err) {

    }
  }


  const categoryName =
    categoryNames[categorySlug] ||
    categorySlug.replace(/-/g, " ");

  // Get products for the selected category
  const categoryProducts = useMemo(() => {
    return products.filter(
      (product) => product.category === categorySlug
    );
  }, [categorySlug]);

  // Get available brands for this category
  const brands = [
    ...new Set(categoryProducts.map((product) => product.brand)),
  ];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...categoryProducts];

    if (selectedBrands.length > 0) {
      result = result.filter((product) =>
        selectedBrands.includes(product.brand)
      );
    }

    result = result.filter(
      (product) => product.price <= maxPrice
    );

    if (inStockOnly) {
      result = result.filter((product) => product.inStock);
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort((a, b) => b.id.localeCompare(a.id));
    }

    return result;
  }, [
    categoryProducts,
    selectedBrands,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const toggleBrand = (brand) => {
    setSelectedBrands((previous) =>
      previous.includes(brand)
        ? previous.filter((item) => item !== brand)
        : [...previous, brand]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setMaxPrice(200000);
    setInStockOnly(false);
    setSortBy("relevance");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">

      {/* Breadcrumb */}
      <div className="mb-5 text-sm text-gray-500">
        Home <span className="mx-2">›</span>
        Shop <span className="mx-2">›</span>
        <span className="font-medium capitalize text-gray-900">
          {categoryName}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">

        {/* Filter Sidebar */}
        <aside className="h-fit rounded-xl border bg-white">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold">Filters</h2>

            <button
              onClick={clearFilters}
              className="text-sm font-medium text-purple-600 hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Brand Filter */}
          <div className="border-b p-4">
            <h3 className="mb-4 font-semibold">Brand</h3>

            <div className="space-y-3">
              {brands.map((brand) => (
                <label
                  key={brand}
                  className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="h-4 w-4 accent-purple-600"
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="border-b p-4">
            <h3 className="mb-3 font-semibold">Maximum Price</h3>

            <input
              type="range"
              min="500"
              max="200000"
              step="500"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(Number(event.target.value))
              }
              className="w-full accent-purple-600"
            />

            <div className="mt-2 flex justify-between text-sm text-gray-500">
              <span>₹500</span>
              <span>₹{maxPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {/* Availability Filter */}
          <div className="p-4">
            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) =>
                  setInStockOnly(event.target.checked)
                }
                className="h-4 w-4 accent-purple-600"
              />
              In Stock Only
            </label>
          </div>
        </aside>

        {/* Product Listing */}
        <section className="min-w-0">

          {/* Heading and Sort */}
          <div className="mb-5 flex flex-col justify-between gap-4 rounded-xl border bg-white p-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-xl font-bold capitalize">
                {categoryName}
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Showing {filteredProducts.length} of{" "}
                {categoryProducts.length} products
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="sort-products"
                className="whitespace-nowrap text-sm text-gray-600"
              >
                Sort By:
              </label>

              <select
                id="sort-products"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-purple-500 sm:w-auto"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border bg-white p-8 text-center">
              <h3 className="text-lg font-semibold">
                No products found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-4 rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CategoryListing;
