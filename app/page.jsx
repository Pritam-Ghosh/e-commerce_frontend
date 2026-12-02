
import HeroBanner from "@/components/section/HeroBanner";
import CategorySection from "@/components/section/CategorySection";
import ProductsSection from "@/components/section/ProductsSection";
import { api, ENDPOINT } from "@/lib/api";

async function Page() {
  let categories = [];

  try {
    const response = await api.get(ENDPOINT.allCategory);
    categories = response.data.categories || [];
  } catch (error) {
    console.error("Category API Error:", error.message);
  }

  const popularProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      subtitle: "Bluetooth headphones",
      price: 1499,
      oldPrice: 1999,
      image: "/cola.jpg",
    },
    {
      id: 2,
      name: "Smart Watch",
      subtitle: "Fitness tracking watch",
      price: 2499,
      oldPrice: 2999,
      image: "/cola.jpg",
    },
    {
      id: 3,
      name: "Running Shoes",
      subtitle: "Comfortable sports shoes",
      price: 1799,
      oldPrice: 2299,
      image: "/cola.jpg",
    },
  ];

  const trendingProducts = [
    {
      id: 4,
      name: "Backpack",
      subtitle: "Everyday travel backpack",
      price: 999,
      oldPrice: 1499,
      image: "/cola.jpg",
    },
  ];

  return (
    <>
      <HeroBanner />

      <CategorySection categories={categories} />

      <ProductsSection
        title="Popular Products"
        id="popular-products"
        products={popularProducts}
      />

      <ProductsSection
        title="Trending Products"
        id="trending-products"
        products={trendingProducts}
      />
    </>
  );
}

export default Page;
