import Avatar from "../ui/Avatar";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function MemoryCard({ memory }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-base-700 bg-base-900 shadow-card">
      <img src={memory.imageUrl} alt={memory.caption ?? ""} className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-2 p-4">
        {memory.caption && <p className="text-sm text-ink-50">{memory.caption}</p>}
        <div className="flex items-center gap-2 text-xs text-ink-500">
          <Avatar src={memory.uploader.avatarUrl} alt={memory.uploader.name} size={20} />
          <span className="font-medium text-ink-300">{memory.uploader.name}</span>
          <span>·</span>
          <span>{formatDate(memory.createdAt)}</span>
        </div>
      </div>
    </div>
  );
}
