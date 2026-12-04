
import HeroBanner from "@/components/section/HeroBanner";
import CategorySection from "@/components/section/CategorySection";
import ProductsSection from "@/components/section/ProductsSection";
import { api, ENDPOINT } from "@/lib/api";

async function Page() {
  let categories = [];
  let products = [];

  // Fetch categories
  try {
    const response = await api.get(ENDPOINT.allCategory);
    categories = response.data.categories || [];
  } catch (error) {
    console.error("Category API Error:", error.message);
  }

  // Fetch products from MongoDB
  try {
    const response = await api.get(ENDPOINT.allProduct);

    products = response.data.productObject || [];
  } catch (error) {
    console.error("Product API Error:", error.message);
  }

  return (
    <>
      <HeroBanner />

      <CategorySection categories={categories} />

      <ProductsSection
        title="All Products"
        id="all-products"
        products={products}
      />
    </>
  );
}

export default Page;
