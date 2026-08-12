import { StarRating } from "./StarRating";

const products = [
  {
    name: "Extra Virgin Olive Oil",
    price: "$32.00",
    rating: 5,
    reviews: 128,
    alt: "Product shot of Tivora Extra Virgin Olive Oil bottle. Minimalist design with a focus on the premium label and dark green glass. Set against a clean cream background with soft shadows. Modern organic wellness vibe.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUqZzkz_4r989Xg2gwyWBwdFzngdIPSA3VuRzNBwHrNb4T8AXJAl9OCY9QiHBrPi3puw6jteJxszBNRJ4BSimXLHSeHKvmWjq5LjEPizqjqpnjLc9jjFesX5MP1_QquE154hz5WgUX2ROU0nkFS0IYf07F694WSu2iLQl1mZVHd2fNdw432CTyUChggW5rJMa7tIWeW9muraKwhtotMeHh6Oilz8hh2Pk6Vnnnl6GD87Kg7ISIxEwk",
  },
  {
    name: "Ethiopian Morning Brew",
    price: "$24.00",
    rating: 4.5,
    reviews: 84,
    alt: "Organic Instant Coffee in a premium tin container. The label features elegant retro-modern typography. Soft ambient lighting creates a warm, premium feel. Minimalist studio setting with subtle earth tones.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWz2LVu7HcAeDggywRkxzCfAEclSRejG-T9bUUIzxZurVMHcab-mndAAODgfjMO3U6xZpsJsWwNUDZtZeZLdtCZ6732azfIeTivA8pgH4Mpp3FI-fova_qKp4GlR99lvmnlcz8k9UbHUtjzJpdMEJH3_Slk40bWxrWhqakBJ9gKP1OZWGLXp16dSd-bt1YlcHm6Nhx90y8JMfud2wdLxuSyzUMrByC5QAiScmQJzDmaA0fcQVIRIWs",
  },
  {
    name: "Calm Ritual Tea",
    price: "$18.00",
    rating: 5,
    reviews: 215,
    alt: "Herbal tea blend in a biodegradable pouch. The package shows a small clear window revealing vibrant flowers and leaves. Clean, airy photography style. Soft lighting and natural textures.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAw4W_jIV8HPqUyjMO_jiIQqoKcFg31zOh5yVGUJku9NoTnFSS0ofqyEIJe3mTpRd7I0A77bWB4c3bM0jV5N9SftLdarlJvSyZ0-O339wLvXnruxPlxS9xMAdiqHnTWk5d9AGTTUMCwPPIbBrWJxeQlnOJByGXMlXo6ejJZgx4dI2N1LwRYPvAXk740axGk6KfA6WAvRYq5nf2akrNgBM41ZM8vtT5kZ2I00i4iJp7TdZqcySXYo2Ke",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-24">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display-hero text-[32px] md:text-[40px] font-bold mb-4">Kitchen Essentials</h2>
            <p className="font-body-main text-on-surface-variant">
              Our most-loved staples, crafted without compromise. Always cold-processed to preserve every drop of
              nutrition.
            </p>
          </div>
          <a
            className="text-primary font-bold border-b border-primary pb-1 hover:opacity-70 transition-opacity"
            href="#"
          >
            View All Products
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white border border-border-subtle rounded-lg p-stack-md flex flex-col group"
            >
              <div className="aspect-square bg-surface mb-6 rounded-md overflow-hidden border border-border-subtle/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt={product.alt}
                  src={product.src}
                />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-headline-card text-[22px]">{product.name}</h3>
                <span className="font-body-main font-bold text-primary">{product.price}</span>
              </div>
              <StarRating rating={product.rating} count={product.reviews} />
              <button className="w-full border border-primary text-primary py-3 rounded-full font-ui-nav font-bold hover:bg-primary hover:text-white transition-all">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
