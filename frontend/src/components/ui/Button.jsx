const VARIANTS = {
  primary:
    "bg-circl-gradient text-white shadow-glow hover:brightness-105 active:brightness-95",
  secondary:
    "bg-base-800 text-ink-50 border border-base-600 hover:bg-base-700",
  ghost: "text-ink-200 hover:text-white hover:bg-base-800",
};

const SIZES = {
  sm: "text-sm px-3 py-1.5 rounded-lg gap-1.5",
  md: "text-sm px-4 py-2.5 rounded-xl gap-2",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
