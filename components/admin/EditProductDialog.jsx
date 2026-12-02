
"use client";

import {
  Pencil,
  ImagePlus,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

import { useState } from "react";
import { api, ENDPOINT } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function EditProductDialog({ product, onUpdate }) {
    const router = useRouter();
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    product.images?.[0]?.url || ""
  );

  const [formData, setFormData] = useState({
    name: product.name || "",
    description: product.description || "",
    price: product.price || "",
    stock: product.stock ?? "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("stock", formData.stock);

      if (imageFile) {
        data.append("image", imageFile);
      }

      const resp = await api.patch(ENDPOINT.updateProduct(product._id), data);

if (resp.data.status === "success") {
  onUpdate(resp.data.product);
  alert("Product updated successfully!");
}

    } catch (err) {
      console.error(
        "Product Update Error:",
        err.response?.data || err.message
      );

      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
          title="Edit"
        >
          <Pencil size={17} />
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Edit Product
          </DialogTitle>

          <DialogDescription>
            Update product details and image.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleUpdateProduct} className="space-y-5">

          {/* Product Image */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Product Image
            </label>

            <div className="rounded-xl border-2 border-dashed border-gray-300 p-5">

              {imagePreview ? (
                <div className="mb-4 flex justify-center">
                  <img
                    src={imagePreview}
                    alt="Product Preview"
                    className="h-32 w-32 rounded-lg object-cover"
                  />
                </div>
              ) : null}

              <label className="flex cursor-pointer flex-col items-center justify-center py-5">
                <div className="mb-3 rounded-full bg-gray-100 p-4">
                  <ImagePlus size={28} className="text-gray-500" />
                </div>

                <p className="text-sm font-medium text-gray-700">
                  Click to change product image
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  PNG, JPG or WEBP (Maximum 5 MB)
                </p>

                <input
                  type="file"
                  name="image"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Stock Quantity
              </label>

              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                step="1"
                required
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Category
            </label>

            <input
              type="text"
              value={product.category?.name || ""}
              readOnly
              className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500 outline-none"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">

            <DialogClose asChild>
              <button
                type="button"
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </DialogClose>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              <Pencil size={17} />
              Update Product
            </button>

          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
