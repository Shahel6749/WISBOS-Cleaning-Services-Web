import { Star } from "@phosphor-icons/react/dist/ssr";

/**
 * StarsRow — `count` filled stars at `size` px.
 * Pure server component, no JS.
 */
export default function StarsRow({ count = 5, size = 16, label }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={label || `${count} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          weight={i < count ? "fill" : "regular"}
          className={i < count ? "text-highlight" : "text-line-strong"}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
