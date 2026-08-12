const navLinks = [
  { label: "Shop All", active: true },
  { label: "Rituals", active: false },
  { label: "Ingredients", active: false },
  { label: "Journal", active: false },
];

export function TopNavBar() {
  return (
    <nav className="w-full sticky top-0 z-50 bg-surface border-b border-border-subtle flex justify-between items-center px-margin-mobile md:px-margin-desktop py-stack-md max-w-container-max mx-auto">
      <div className="flex items-center gap-10">
        <a className="font-display-hero text-[32px] font-extrabold tracking-tighter text-primary" href="#">
          TIVORA
        </a>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              className={
                link.active
                  ? "font-ui-nav text-[14px] font-bold border-b-2 border-primary pb-1 text-primary"
                  : "font-ui-nav text-[14px] text-on-surface-variant hover:text-primary transition-colors"
              }
              href="#"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center border border-border-subtle rounded-full px-4 py-2 bg-white focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
          <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 text-[14px] ml-2 w-48 outline-none"
            placeholder="Search essentials..."
            type="text"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-on-surface-variant hover:text-primary transition-all">
            <span className="material-symbols-outlined">person</span>
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-all relative">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
