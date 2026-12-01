
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductTable from "@/components/admin/ProductTable";
import AddProductDialog from "../../../../../components/admin/AddProductDialog";
import { api, ENDPOINT } from "../../../../../lib/api";

export default async function CategoryProductsPage({ params }) {
  const { slug } = await params;

  let categoryProducts = [];

  try {
    const response = await api.get(
      ENDPOINT.productsByCategory(slug)
    );

    categoryProducts = response.data.products || [];

  } catch (error) {
    console.error(
      "Category Products API Error:",
      error.response?.data || error.message
    );
  }

  const categoryName = slug.replace(/-/g, " ");

  const inStockCount = categoryProducts.filter(
    (product) => product.stock > 0
  ).length;

  const outOfStockCount = categoryProducts.filter(
    (product) => product.stock === 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin/categories"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Categories
          </Link>

          <h1 className="text-2xl font-semibold capitalize text-gray-900">
            {categoryName}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all products in {categoryName}.
          </p>
        </div>

        <AddProductDialog categoryName={categoryName} />
      </div>

      {/* Product Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {categoryProducts.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">In Stock</p>
          <h2 className="mt-2 text-2xl font-semibold text-green-600">
            {inStockCount}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <h2 className="mt-2 text-2xl font-semibold text-red-600">
            {outOfStockCount}
          </h2>
        </div>
      </div>

      {/* Products Table */}
      <ProductTable
        products={categoryProducts}
        title={`${categoryName} Products`}
      />
    </div>
  );
}
