
import CategoryListing from "../../../components/section/CategoryListing";

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;

  return (
    <main>
      <CategoryListing categorySlug={categorySlug} />
    </main>
  );
}
