const proofPoints = [
  {
    icon: "temp_preferences_custom",
    title: "100% Cold Processed",
    description: "We never exceed 40°C, ensuring all natural enzymes and nutrients remain fully intact.",
  },
  {
    icon: "visibility",
    title: "Transparent Sourcing",
    description: "Trace every single ingredient back to its origin farm with our digital sourcing map.",
  },
  {
    icon: "eco",
    title: "Zero Additives",
    description: "No fillers, no preservatives, and no synthetic flavors. Just pure, whole-food goodness.",
  },
];

export function QualityBanner() {
  return (
    <section className="border-y border-border-subtle py-16 bg-white">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {proofPoints.map((point) => (
            <div key={point.title} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-surface-variant rounded-full flex items-center justify-center mb-6 text-primary">
                <span className="material-symbols-outlined text-[32px]">{point.icon}</span>
              </div>
              <h3 className="font-headline-card text-[24px] mb-2">{point.title}</h3>
              <p className="text-on-surface-variant font-body-main">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
