import { useState } from "react";
import { Image as ImageIcon, Send } from "lucide-react";

export default function ChatComposer({ onSend, sending }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend({ content: trimmed });
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 border-t border-base-700 bg-base-900 p-3"
    >
      <button
        type="button"
        className="rounded-lg p-2 text-ink-400 hover:bg-base-800 hover:text-white"
        aria-label="Attach image"
        title="Image messages are wired to the same send action once storage exists"
      >
        <ImageIcon size={20} />
      </button>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 rounded-xl border border-base-700 bg-base-800 px-4 py-2.5 text-sm text-ink-50 placeholder:text-ink-500 focus:border-circl-orange"
      />
      <button
        type="submit"
        disabled={!value.trim() || sending}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-circl-gradient text-white disabled:opacity-50"
        aria-label="Send message"
      >
        <Send size={18} />
      </button>
    </form>
  );
}
