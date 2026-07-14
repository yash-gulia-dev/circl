export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-base-700/60 ${className}`}
      aria-hidden="true"
    />
  );
}
