"use client";

import Link from "next/link";
import { api, ENDPOINT } from "../../../../lib/api";
import AddCategoryDialog from "../../../../components/atom/AddCategoryDialog";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const resp = await api.get(ENDPOINT.allCategory);
      setCategories(resp.data.categories || []);
    } catch (err) {
      console.log("Category API Error:", err.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);


  const handleAddCategory = async (formData) => {
    try {
      const resp = await api.post(ENDPOINT.createCategory, formData);

      if (resp.data.status === "success") {
        alert("New category created!");
        await fetchCategories();
        return true;
      }

      return false;
    } catch (err) {
      console.log("Category API Error:", err.message);
      alert(err.response?.data?.message || err.message);
      return false;
    }
  };


  const handleUpdateCategory = async (id, formData) => {
    try {
      const resp = await api.patch(
        ENDPOINT.updateCategory(id),
        formData
      );

      if (resp.data.status === "success") {
        alert("Category updated successfully!");
        await fetchCategories();
        return true;
      }

      return false;
    } catch (err) {
      console.log("Category API Error:", err.message);
      alert(err.response?.data?.message || err.message);
      return false;
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      const resp = await api.delete(
        ENDPOINT.deleteCategory(id)
      );

      if (resp.data.status === "success") {
        alert("Category delete successfully!");
        await fetchCategories();
        return true;
      }

      return false;
    } catch (err) {
      console.log("Category API Error:", err.message);
      alert(err.response?.data?.message || err.message);
      return false;
    }
  };
  return (
    <div className="space-y-6">


      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Categories
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your store categories and their products.
          </p>
        </div>


        <div>
          <AddCategoryDialog
            handleAddCategory={handleAddCategory}
          />
        </div>
      </div>


      <div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

          {categories.map((category) => (
            <div
              key={category._id}
              className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-gray-300 hover:shadow-md"
            >


              <Link href={`/admin/categories/${category.slug}`}>
                {/* <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-100">

                </div> */}

                <h3 className="mt-4 font-semibold text-gray-900 group-hover:text-blue-600">
                  {category.name}
                </h3>
              </Link>

              <div className="mt-4">
                <AddCategoryDialog
                  category={category}
                  handleUpdateCategory={handleUpdateCategory}
                />
              </div>
              <button
                type="button"
                onClick={() => handleDeleteCategory(category._id)}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
              >
                <Trash2 size={16} />
                Delete Category
              </button>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}