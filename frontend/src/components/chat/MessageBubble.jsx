import Avatar from "../ui/Avatar";

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function MessageBubble({ message, isOwn }) {
  return (
    <div className={`flex items-end gap-2.5 ${isOwn ? "flex-row-reverse" : ""}`}>
      {!isOwn && (
        <Avatar src={message.sender.avatarUrl} alt={message.sender.name} size={28} />
      )}
      <div className={`flex max-w-[70%] flex-col ${isOwn ? "items-end" : "items-start"}`}>
        {!isOwn && (
          <span className="mb-1 px-1 text-xs font-medium text-ink-500">
            {message.sender.name}
          </span>
        )}
        {message.imageUrl ? (
          <img
            src={message.imageUrl}
            alt=""
            className="max-w-full rounded-2xl border border-base-700 object-cover"
          />
        ) : (
          <div
            className={`rounded-2xl px-4 py-2.5 text-sm ${
              isOwn
                ? "bg-circl-gradient text-white"
                : "bg-base-800 text-ink-50"
            }`}
          >
            {message.content}
          </div>
        )}
        <span className="mt-1 px-1 text-[11px] text-ink-500">
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}
