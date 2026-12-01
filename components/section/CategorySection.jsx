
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
  ArrowRight,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";



export default function CategorySection({ categories = [] }) {
  return (
    <section
      id="categories"
      className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8"
    >

      {/* Section Heading */}
      <div className="mb-7 flex items-center justify-between">
        <h2 className="text-xl font-extrabold tracking-tight text-gray-950 sm:text-2xl">
          Shop by Category
        </h2>

        <Link
          href="#products"
          className="group flex items-center gap-1 text-sm font-bold text-blue-600 transition hover:text-blue-800"
        >
          View All
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8 lg:gap-5">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              href={`/categories/${category.slug}`}
              key={category.slug}
              className="block"
            >
              <Card
                className={`${category.color} h-full cursor-pointer rounded-2xl border-0 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
              >
                <CardContent className="flex min-h-[125px] flex-col items-center justify-center gap-4 p-4">

                  {/* Category Icon */}
                  <div className="flex h-14 w-14 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {/* <Icon
                      size={43}
                      strokeWidth={1.7}
                      className={category.iconColor}
                    /> */}
                  </div>

                  {/* Category Name */}
                  <h3 className="text-center text-xs font-bold text-gray-900 sm:text-sm">
                    {category.name}
                  </h3>

                </CardContent>
              </Card>
            </Link>
          );
        })}

      </div>
    </section>
  );
}
