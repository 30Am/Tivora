const footerLinks = ["Sourcing", "Privacy", "Terms", "Shipping"];

export function Footer() {
  return (
    <footer className="w-full py-stack-lg bg-surface-container border-t border-border-subtle flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop gap-stack-md">
      <div className="flex flex-col items-center md:items-start gap-2">
        <a className="font-display-hero text-[24px] text-primary font-bold" href="#">
          TIVORA
        </a>
        <p className="text-[12px] font-label-caps text-on-surface-variant">
          © 2024 TIVORA WELLNESS. MADE FOR GOODNESS.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        {footerLinks.map((link) => (
          <a
            key={link}
            className="font-body-main text-[14px] text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            {link}
          </a>
        ))}
      </div>
      <div className="flex gap-4">
        <a
          className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded-full text-primary hover:bg-primary hover:text-white transition-all"
          href="#"
        >
          <span className="material-symbols-outlined text-[20px]">public</span>
        </a>
        <a
          className="w-10 h-10 flex items-center justify-center border border-border-subtle rounded-full text-primary hover:bg-primary hover:text-white transition-all"
          href="#"
        >
          <span className="material-symbols-outlined text-[20px]">mail</span>
        </a>
      </div>
    </footer>
  );
}
