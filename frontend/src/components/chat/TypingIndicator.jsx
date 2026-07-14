export default function TypingIndicator({ name }) {
  return (
    <div className="flex items-center gap-2 px-1 text-xs text-ink-500">
      <span className="flex gap-0.5">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-500 [animation-delay:-0.2s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-500 [animation-delay:-0.1s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-500" />
      </span>
      {name} is typing...
    </div>
  );
}
