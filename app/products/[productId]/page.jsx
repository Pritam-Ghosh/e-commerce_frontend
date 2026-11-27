
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetails from "@/components/atom/ProductDetails";

export default async function ProductDetailPage({ params }) {
  const { productId } = await params;

  const product = products.find(
    (item) => String(item.id || item._id) === productId
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <ProductDetails product={product} />
    </main>
  );
}
