export function StarRating({ rating, count }: { rating: number; count: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center mb-6">
      <div className="flex text-tertiary">
        {Array.from({ length: fullStars }).map((_, i) => (
          <span
            key={`full-${i}`}
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
        ))}
        {hasHalfStar && (
          <span
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: "'FILL' 0.5" }}
          >
            star_half
          </span>
        )}
      </div>
      <span className="text-[12px] ml-2 text-on-surface-variant font-body-main">({count})</span>
    </div>
  );
}
