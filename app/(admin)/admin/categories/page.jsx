
import Link from "next/link";
import {
  Shirt,
  Headphones,
  Smartphone,
  Laptop,
  Sofa,
  Sparkles,
  Dumbbell,
  BookOpen,
  Plus,
  FolderTree,
} from "lucide-react";
import {api,ENDPOINT} from "../../../../lib/api" 
// let categories = [
//   {
//     name: "Fashion",
//     slug: "fashion",
//     icon: Shirt,
//     color: "bg-emerald-50",
//     iconColor: "text-emerald-600",
//     products: 245,
//   },
//   {
//     name: "Electronics",
//     slug: "electronics",
//     icon: Headphones,
//     color: "bg-sky-50",
//     iconColor: "text-sky-600",
//     products: 180,
//   },
//   {
//     name: "Mobiles",
//     slug: "mobiles",
//     icon: Smartphone,
//     color: "bg-purple-50",
//     iconColor: "text-purple-600",
//     products: 120,
//   },
//   {
//     name: "Laptops",
//     slug: "laptops",
//     icon: Laptop,
//     color: "bg-violet-50",
//     iconColor: "text-violet-600",
//     products: 85,
//   },
//   {
//     name: "Home & Living",
//     slug: "home-living",
//     icon: Sofa,
//     color: "bg-amber-50",
//     iconColor: "text-amber-600",
//     products: 96,
//   },
//   {
//     name: "Beauty",
//     slug: "beauty",
//     icon: Sparkles,
//     color: "bg-pink-50",
//     iconColor: "text-pink-600",
//     products: 75,
//   },
//   {
//     name: "Sports",
//     slug: "sports",
//     icon: Dumbbell,
//     color: "bg-orange-50",
//     iconColor: "text-orange-600",
//     products: 68,
//   },
//   {
//     name: "Books",
//     slug: "books",
//     icon: BookOpen,
//     color: "bg-yellow-50",
//     iconColor: "text-yellow-600",
//     products: 50,
//   },
// ];




export default async function AdminCategoriesPage() {


   let categories = []

   try{
const resp = await api.get(ENDPOINT.allCategory);
categories = resp.data.categories
   }catch(err){
 console.error("Category API Error:", error.message);
   }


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
      </div>



      <div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/admin/categories/${category.slug}`}
                className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-gray-300 hover:shadow-md"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-xl ${category.color}`}
                >
                  {/* <Icon
                    size={32}
                    strokeWidth={1.8}
                    className={category.iconColor}
                  /> */}
                </div>

                <h3 className="mt-4 font-semibold text-gray-900 group-hover:text-blue-600">
                  {category.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {category.products} Products
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
