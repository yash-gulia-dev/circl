const STATUS_COLOR = {
  online: "bg-emerald-400",
  away: "bg-amber-400",
  offline: "bg-ink-500",
};

/**
 * Circular avatar with optional presence dot.
 * `size` controls both dimensions in px.
 */
export default function Avatar({
  src,
  alt = "",
  size = 40,
  status,
  ring = false,
  className = "",
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={`h-full w-full rounded-full object-cover ${
          ring ? "ring-2 ring-base-700" : ""
        }`}
      />
      {status && (
        <span
          className={`absolute bottom-0 right-0 block rounded-full border-2 border-base-800 ${STATUS_COLOR[status]}`}
          style={{ width: size * 0.3, height: size * 0.3 }}
          aria-label={status}
        />
      )}
    </span>
  );
}
