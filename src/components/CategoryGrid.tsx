const categories = [
  {
    name: "Cold-Pressed Oils",
    badge: "COOK & DRIZZLE",
    badgeClass: "bg-primary",
    alt: "Close-up of a premium glass oil bottle with a minimalist label. Golden liquid inside glows under soft kitchen lighting. Styled with a branch of olives and a linen napkin. High-end modern organic aesthetic with cream and terracotta accents.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnj_BAywTYu5KxQpMEvtks2GKxndRfgVgWoUAGi3NBYSz7XLFPSc2ePA2WhsnqF9gFCQO0OjMrKP6SAr5b4vJwA-GB_SEPoKuK_G5HlM02z1oC-ul79dHZhHjsC3OvJ-teauBxUSy0T-Rf0LXewSqVsRO9K1BJ5YN8lKnIO9-Et5F8uyYwetWA5Pwibcp1Ko8ybTXKsvV-RLdRKgw8jHfKUg5UpYkQeagzfF7qlLZUQ54CHGX7Ct1q",
  },
  {
    name: "Instant Coffees",
    badge: "BREW & SIP",
    badgeClass: "bg-tertiary",
    alt: "Artisanal coffee packaging sitting on a wooden surface beside a steaming ceramic mug. Warm morning light filters through, creating a cozy and revitalizing atmosphere. The packaging is earth-toned with clean serif typography.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfcyg93PtOH1bjpNFhG51GGsy5misONpmy8nvUsZRolwHsVPVqNM6I30P9I9qkxfc99r4C46z8M5wCUfhiF8lfA298cTxZq4C3xoGKBjwNGnJSMxdhsnelPc1rfOq8MsBgOAokBeEFhHkyXlD7k5FQrw55JA5ILjuwLy-tYNBlWdFENNqmnuNPzHzbEthxT_KJ9ma2GgkbGgecHsb3sS4_IFJlU4uxMzbTfrROMfPnmY6UEbaot5st",
  },
  {
    name: "Herbal Teas",
    badge: "SOOTHE & RENEW",
    badgeClass: "bg-secondary",
    alt: "Loose leaf herbal tea blends in a clear glass jar. Visible petals of chamomile and dried lavender. A wooden spoon rests nearby. The scene is bright and airy, evoking a sense of calm and natural healing.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgEBlc8Y6ujTL4zYV30GJw3SB8Jpbeyt4pF9bTBFWWuS1bT9VtrpU80W20XYvuBiUxyS5QAD03wPmgQOiMTwF9OraVSplLa5FL2V0-cYLnx3otwHl0zHEFYOxGhS56okoaQadyxu9MwLCRdEiEdms2gEONVhvVOUE4l3TQWv6zEOWwVr65aaW79PaJtvwBkWscaqooNhSQZt_i5i85ymRY5GlF3weTRz_FJgt1eC28r8-lk7QHAaRq",
  },
  {
    name: "Organic Nuts",
    badge: "SNACK & FUEL",
    badgeClass: "bg-primary-container",
    alt: "A variety of raw, organic nuts including almonds and walnuts presented in a ceramic bowl. Moody, natural lighting highlights the rough textures and rich earth tones. Minimalist and high-end snack presentation.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQj8Hr0cMXLe6q4LwD_MuE3VtvJq-tHNOMptfbgp3TIkAK9ABxPimEUeQoRGCILsjVt0RrxeP03s9Yor_OwNSlUpCJF9mR3nw0rVhAIQJhyMh6gcIhVjA_5MSdUrkNFt2YOx_RldR-Q5mJ4SOMWZANJGq9IJzjgTDPQnaQ-fL2rspTJb5MkgGzzH5GE0ZKQXlD2CKt20GVM8oX9UepOf4dQ5CXnrR4Ug54QMoC7S4Adg0O4GLOV0A6",
  },
];

export function CategoryGrid() {
  return (
    <section className="bg-surface py-20 border-y border-border-subtle">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-12">
          <h2 className="font-display-hero text-[32px] font-bold">Shop by Ritual</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {categories.map((category) => (
            <div key={category.name} className="group cursor-pointer">
              <div className="aspect-[4/5] bg-white rounded-xl border border-border-subtle overflow-hidden mb-4 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={category.alt}
                  src={category.src}
                />
                <div className="absolute top-4 left-4">
                  <span
                    className={`${category.badgeClass} text-white px-3 py-1 rounded font-label-caps text-[10px]`}
                  >
                    {category.badge}
                  </span>
                </div>
              </div>
              <h3 className="font-headline-card text-[20px] text-center group-hover:text-primary transition-colors">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
