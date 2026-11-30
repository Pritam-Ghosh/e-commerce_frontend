
import Link from "next/link";
import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  FolderTree,
  Package,
  CheckCircle2,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Fashion",
    slug: "fashion",
    description: "Clothing, shoes and accessories",
    products: 245,
    status: "Active",
    image: "👕",
  },
  {
    id: 2,
    name: "Electronics",
    slug: "electronics",
    description: "Electronic devices and accessories",
    products: 180,
    status: "Active",
    image: "🎧",
  },
  {
    id: 3,
    name: "Mobiles",
    slug: "mobiles",
    description: "Smartphones and mobile accessories",
    products: 120,
    status: "Active",
    image: "📱",
  },
  {
    id: 4,
    name: "Laptops",
    slug: "laptops",
    description: "Laptops and computer accessories",
    products: 85,
    status: "Active",
    image: "💻",
  },
  {
    id: 5,
    name: "Home & Living",
    slug: "home-living",
    description: "Furniture and home essentials",
    products: 96,
    status: "Active",
    image: "🛋️",
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    description: "Beauty and personal care products",
    products: 75,
    status: "Inactive",
    image: "✨",
  },
  {
    id: 7,
    name: "Sports",
    slug: "sports",
    description: "Sports and fitness equipment",
    products: 68,
    status: "Active",
    image: "🏋️",
  },
  {
    id: 8,
    name: "Books",
    slug: "books",
    description: "Books and educational materials",
    products: 50,
    status: "Active",
    image: "📚",
  },
];

const stats = [
  {
    title: "Total Categories",
    value: "8",
    icon: FolderTree,
  },
  {
    title: "Active Categories",
    value: "7",
    icon: CheckCircle2,
  },
  {
    title: "Total Products",
    value: "919",
    icon: Package,
  },
];

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Categories
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your store categories and organize products.
          </p>
        </div>

        <Link
          href="/admin/categories/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <Plus size={18} />
          Add Category
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <Icon size={20} className="text-gray-400" />
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Category Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              All Categories
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View and manage all your product categories.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search categories..."
              className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-gray-400"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Slug</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {categories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-xl">
                        {category.image}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {category.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {category.slug}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {category.products}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        category.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {category.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/categories/${category.id}`}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-black"
                        aria-label="Edit category"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        type="button"
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete category"
                      >
                        <Trash2 size={16} />
                      </button>

                      <button
                        type="button"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label="More actions"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing 1–8 of 8 categories
          </p>

          <div className="flex gap-2">
            <button
              disabled
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-400"
            >
              Previous
            </button>
            <button className="rounded-lg border border-gray-200 bg-black px-3 py-1.5 text-sm text-white">
              1
            </button>
            <button
              disabled
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-400"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
