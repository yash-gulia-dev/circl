export default function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`w-full rounded-xl border border-base-700 bg-base-900 px-3.5 py-2.5 text-sm text-ink-50 placeholder:text-ink-500 focus:border-circl-orange ${className}`}
      {...props}
    />
  );
}
