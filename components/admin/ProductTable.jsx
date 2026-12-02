"use client"
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { api, ENDPOINT } from "../../lib/api"
import { useState } from "react";
import EditProductDialog from "./EditProductDialog";
export default function ProductTable({ products = [], title = "All Products" }) {

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const [productList, setProductList] = useState(products)

  const handleDelete = async (productId) => {
    try {
      const resp = await api.delete(ENDPOINT.deleteProduct(productId))

      if (resp.data.status === "success") {
        console.log("resp delete: ", resp)
        setProductList((prev) =>
          prev.filter((product) => product._id !== productId)
        )
      }
    } catch (err) {
      console.log(err.message)
    }
  }

  const handleUpdate = (updatedProduct) => {
    setProductList((prev) =>
      prev.map((product) =>
        product._id === updatedProduct._id
          ? updatedProduct
          : product
      )
    );
  };
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h2 className="font-semibold text-gray-900">{title}</h2>
        <span className="text-sm text-gray-500">
          Showing {productList.length} products
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">Product</th>
              <th className="px-5 py-4 font-medium">Category</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Stock</th>
              {/* <th className="px-5 py-4 font-medium">Status</th> */}
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {productList.map((product) => (
              <tr key={product._id} className="hover:bg-gray-50">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.images?.[0]?.url || "/placeholder.png"}
                      alt={product.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <span className="text-sm font-medium text-gray-900">
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {product.category?.name || product.category}
                </td>

                <td className="px-5 py-4 text-sm font-medium text-gray-900">
                  {formatPrice(product.price)}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {product.stock}
                </td>

                {/* <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${product.status === "In Stock"
                      ? "bg-green-50 text-green-700"
                      : product.status === "Low Stock"
                        ? "bg-yellow-50 text-yellow-700"
                        : "bg-red-50 text-red-700"
                      }`}
                  >
                    {product.status}
                  </span>
                </td> */}

                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <EditProductDialog
                      product={product}
                      onUpdate={handleUpdate}
                    />

                    <button
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete"
                      onClick={() => handleDelete(product._id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {productList.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
