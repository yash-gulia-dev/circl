import { emojiPickerOptions } from "../../lib/fixtures";

export default function EmojiPicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-8 gap-2">
      {emojiPickerOptions.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onChange(emoji)}
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl transition-colors ${
            value === emoji
              ? "bg-circl-gradient"
              : "bg-base-800 hover:bg-base-700"
          }`}
          aria-pressed={value === emoji}
          aria-label={`Choose ${emoji}`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
