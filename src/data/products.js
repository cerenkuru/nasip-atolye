// Simple real-looking dataset with square-friendly image URLs (placeholder images for now)
// Replace image URLs with real assets later.

const base = "https://picsum.photos"; // square endpoints

export const products = Array.from({ length: 120 }).map((_, i) => {
  const id = i + 1;
  return {
    id,
    title: `Ürün ${id}`,
    description: "Kısa ürün açıklaması. Yüksek kalite ve modern tasarım.",
    image: `${base}/seed/product_${id}/600`,
    tags: id % 5 === 0 ? ["İndirim"] : id % 3 === 0 ? ["Popüler"] : ["Yeni"],
  };
});
