export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
      {Icon && (
        <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-base-800 text-ink-400">
          <Icon size={22} />
        </div>
      )}
      <p className="text-sm font-medium text-ink-200">{title}</p>
      {description && <p className="max-w-xs text-xs text-ink-500">{description}</p>}
      {action}
    </div>
  );
}
