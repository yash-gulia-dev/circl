import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Textarea from "../ui/Textarea";
import { moodOptions } from "../../lib/fixtures";
import { checkinsService } from "../../services/checkinsService";

export default function  ({ open, onClose, onSuccess , circleId }) {
  const [mood, setMood] = useState(null);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!mood) {
      setError("Pick how you're feeling first.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await checkinsService.createCheckIn( circleId , { mood, note });
      setMood(null);
      setNote("");
      onSuccess?.();
      onClose();
    } catch {
      setError("Couldn't save your check-in. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Daily Check-In">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium text-ink-200">How are you feeling?</p>
          <div className="flex justify-between gap-2">
            {moodOptions.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMood(m.key)}
                className={`flex flex-1 flex-col items-center gap-1 rounded-xl border py-3 transition-colors ${
                  mood === m.key
                    ? "border-circl-orange bg-circl-orange/10"
                    : "border-base-700 bg-base-800 hover:bg-base-700"
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-xs text-ink-300">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Textarea
          rows={3}
          placeholder="Add a short note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {error && <p className="text-xs text-circl-coral">{error}</p>}

        <div className="flex justify-end gap-3 pt-1">
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={submitting}>
            {submitting ? "Saving..." : "Save Check-In"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
