export function Newsletter() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-4xl mx-auto px-margin-mobile text-center">
        <h2 className="font-display-hero text-[40px] font-bold mb-6">Join the Ritual</h2>
        <p className="font-body-main text-on-surface-variant mb-10 text-[18px]">
          Get 15% off your first order and stay updated with our seasonal harvests and wellness journals.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <input
            className="flex-grow px-6 py-4 rounded-full border border-border-subtle focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            placeholder="your@email.com"
            type="email"
          />
          <button
            className="pill-button bg-primary text-white px-10 py-4 rounded-full font-ui-nav font-bold whitespace-nowrap"
            type="submit"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-6 text-[12px] font-label-caps text-on-surface-variant">
          WE RESPECT YOUR PRIVACY. UNSUBSCRIBE ANYTIME.
        </p>
      </div>
    </section>
  );
}
