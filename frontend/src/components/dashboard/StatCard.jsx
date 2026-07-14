export default function StatCard({ icon: Icon, label, value, sublabel, tint }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-base-700 bg-base-900 p-5 shadow-card">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{ background: tint }}
      >
        <Icon size={22} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-ink-400">{label}</p>
        <p className="font-display text-2xl font-bold text-white">{value}</p>
        <p className="truncate text-xs text-ink-500">{sublabel}</p>
      </div>
    </div>
  );
}
