import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Field from "../ui/Field";

export default function AddMemoryModal({ open, onClose, onSubmit }) {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError("Add an image URL to share.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ imageUrl: imageUrl.trim(), caption: caption.trim() });
      setImageUrl("");
      setCaption("");
      onClose();
    } catch {
      setError("Couldn't add that memory. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add a Memory">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field
          label="Image URL"
          hint="Direct file upload arrives once object storage is wired up on the backend — paste a link for now."
        >
          <Input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://..."
          />
        </Field>
        <Field label="Caption">
          <Textarea
            rows={2}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="What made this moment?"
          />
        </Field>
        {error && <p className="text-xs text-circl-coral">{error}</p>}
        <div className="flex justify-end gap-3 pt-1">
          <Button type="button" variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={submitting}>
            {submitting ? "Adding..." : "Add Memory"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
