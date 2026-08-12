export function Hero() {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <span className="inline-block bg-secondary-container text-secondary px-3 py-1 rounded-md font-label-caps text-[12px] tracking-widest uppercase">
            100% NATURAL &amp; SOLVENT FREE
          </span>
          <h1 className="font-display-hero text-[40px] md:text-[56px] leading-[1.1] text-on-background font-bold">
            Pure, Unfiltered Goodness For Your Daily Kitchen &amp; Rituals.
          </h1>
          <p className="font-body-main text-[18px] text-on-surface-variant max-w-lg">
            Thoughtfully sourced, minimally processed, and delivered from our soil to your sanctuary.
            Rediscover the vitality of true organic nourishment.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="pill-button bg-primary text-white px-8 py-4 rounded-full font-ui-nav font-bold hover:bg-primary-container">
              Shop The Collection
            </button>
            <button className="pill-button border border-secondary text-secondary px-8 py-4 rounded-full font-ui-nav font-bold hover:bg-secondary hover:text-white transition-colors">
              Our Story
            </button>
          </div>
        </div>
        <div className="relative aspect-square md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden border border-border-subtle bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-full h-full object-cover"
            alt="A premium product arrangement featuring artisanal glass bottles of golden cold-pressed oils, organic coffee beans in textured paper bags, and dried herbal tea leaves. The lighting is soft and natural, emphasizing textures like wood, linen, and glass. The scene is set in a bright, minimalist kitchen with warm terracotta and cream tones reflecting a high-end wellness brand aesthetic."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAWWjE3LyN9ejGhiqY-JMjt4RRoDho1tfC-7-dneRggxePuuAkYVUwZDra8N1e30DjrG7lfHiBduq4JO6CaN9H7v-SViFP_wxNOn5WgfPrH1uAx-EW00vF_jMjTes3dwFkDxk878d1T-0P3OY--LzGkvaS8ezJtNFdQ7kpefjRXywwTQgE9C5yyk17uw4inAhmkXZNIJy1CNyoiZnicxZUCXqHbikYWRhYxHfE1fJaAYlf348v27ki"
          />
        </div>
      </div>
    </section>
  );
}
