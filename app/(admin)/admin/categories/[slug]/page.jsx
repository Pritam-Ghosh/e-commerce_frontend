
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductTable from "@/components/admin/ProductTable";
import AddProductDialog from "../../../../../components/admin/AddProductDialog";

const categories = {
  fashion: "Fashion",
  electronics: "Electronics",
  mobiles: "Mobiles",
  laptops: "Laptops",
  "home-living": "Home & Living",
  beauty: "Beauty",
  sports: "Sports",
  books: "Books",
};

const products = [
  {
    id: 1,
    name: "Premium Headphones",
    category: "Electronics",
    price: 2499,
    stock: 25,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 2,
    name: "Wireless Speaker",
    category: "Electronics",
    price: 3999,
    stock: 12,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 3,
    name: "Men's Casual T-Shirt",
    category: "Fashion",
    price: 799,
    stock: 30,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 4,
    name: "Running Shoes",
    category: "Fashion",
    price: 1999,
    stock: 5,
    status: "Low Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 5,
    name: "Smartphone",
    category: "Mobiles",
    price: 15999,
    stock: 15,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 6,
    name: "Laptop Pro",
    category: "Laptops",
    price: 55999,
    stock: 8,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 7,
    name: "Face Care Kit",
    category: "Beauty",
    price: 999,
    stock: 0,
    status: "Out of Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 8,
    name: "Fitness Dumbbells",
    category: "Sports",
    price: 1499,
    stock: 20,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 9,
    name: "The Psychology of Money",
    category: "Books",
    price: 399,
    stock: 18,
    status: "In Stock",
    image: "https://placehold.co/100x100",
  },
  {
    id: 10,
    name: "Modern Sofa",
    category: "Home & Living",
    price: 18999,
    stock: 4,
    status: "Low Stock",
    image: "https://placehold.co/100x100",
  },
];

export default async function CategoryProductsPage({ params }) {
  const { slug } = await params;

  const categoryName = categories[slug];

  if (!categoryName) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Category Not Found
        </h2>

        <Link
          href="/admin/categories"
          className="mt-4 inline-flex text-sm text-blue-600 hover:underline"
        >
          Back to Categories
        </Link>
      </div>
    );
  }

  const categoryProducts = products.filter(
    (product) => product.category === categoryName
  );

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

          <h1 className="text-2xl font-semibold text-gray-900">
            {categoryName}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all products in {categoryName}.
          </p>
        </div>

        {/* Add Product Dialog */}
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
            {categoryProducts.filter((p) => p.stock > 0).length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <h2 className="mt-2 text-2xl font-semibold text-red-600">
            {categoryProducts.filter((p) => p.stock === 0).length}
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
