
"use client";

import {
  Plus,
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

export default function AddProductDialog({ categoryName, categoryId }) {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [formData, setFormData] = useState({
    image: "",
    name: "",
    description: "",
    price: "",
    stock: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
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
  setImagePreview(URL.createObjectURL(file)); // Add this line
};
  // const handleImageChange = (e) => {
  //   const file = e.target.files?.[0];

  //   if (!file) return;

  //   if (!file.type.startsWith("image/")) {
  //     alert("Please select a valid image");
  //     return;
  //   }

  //   if (file.size > 5 * 1024 * 1024) {
  //     alert("Image size must be less than 5 MB");
  //     return;
  //   }

  //   setImageFile(file);
  // };




  // const handleCreateProduct = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const slug = formData.name
  //       .toLowerCase()
  //       .trim()
  //       .replace(/[^a-z0-9]+/g, "-")
  //       .replace(/^-|-$/g, "");

  //     const resp = await api.post(ENDPOINT.createProduct, {
  //       name: formData.name,
  //       slug,
  //       description: formData.description,
  //       price: Number(formData.price),
  //       stock: Number(formData.stock),
  //       category: categoryId,
  //       images: [
  //         {
  //           url: formData.image,
  //           publicId: ""
  //         }
  //       ]
  //     });

  //     if (resp.data.status === "success") {
  //       alert("Product created successfully!");
  //     }

  //   } catch (err) {
  //     console.error(
  //       "Product Creation Error:",
  //       err.response?.data || err.message
  //     );

  //     alert(err.response?.data?.message || err.message);
  //   }
  // };


  const handleCreateProduct = async (e) => {
  e.preventDefault();

  try {
    const data = new FormData();

    data.append("image", imageFile);
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("category", categoryId);

    const resp = await api.post(
      ENDPOINT.createProduct,
      data
    );

    if (resp.data.status === "success") {
      alert("Product created successfully!");
    }

  } catch (err) {
    console.error(
      "Product Creation Error:",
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
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          <Plus size={18} />
          Add Product
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[650px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Add New Product
          </DialogTitle>

          <DialogDescription>
            Add product details and upload its image to your store.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleCreateProduct} className="space-y-5">

          {/* Product Image */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Product Image <span className="text-red-500">*</span>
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
  ) : (
    <label className="flex cursor-pointer flex-col items-center justify-center py-5">
      <div className="mb-3 rounded-full bg-gray-100 p-4">
        <ImagePlus size={28} className="text-gray-500" />
      </div>

      <p className="text-sm font-medium text-gray-700">
        Click to upload product image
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
  )}
</div>
          </div>

          {/* Product Name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Product Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Description <span className="text-red-500">*</span>
            </label>

            <textarea
              name="description"
              placeholder="Describe your product..."
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-500"
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Price (₹) <span className="text-red-500">*</span>
              </label>

              <input
                type="number"
                name="price"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Stock Quantity <span className="text-red-500">*</span>
              </label>

              <input
                type="number"
                name="stock"
                placeholder="Enter quantity"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                step="1"
                required
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-gray-500"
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
              value={categoryName || ""}
              readOnly
              className="w-full cursor-not-allowed rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-500 outline-none"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <DialogClose asChild>
              <button
                type="button"
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </DialogClose>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <Plus size={17} />
              Add Product
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
