import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { circlesService } from "../services/circlesService";
import { useCircles } from "../context/CirclesContext";
import { circleTypes, circleTypeEmojiSuggestions } from "../lib/fixtures";
import Field from "../components/ui/Field";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Select from "../components/ui/Select";
import EmojiPicker from "../components/ui/EmojiPicker";
import Button from "../components/ui/Button";

export default function CreateCirclePage() {
  const navigate = useNavigate();
  const { refetch } = useCircles();

  const [name, setName] = useState("");
  const [type, setType] = useState(circleTypes[0]);
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState(circleTypeEmojiSuggestions[circleTypes[0]]);
  const [emojiTouched, setEmojiTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleTypeChange(newType) {
    setType(newType);
    // Suggest an emoji for the new type, but only if the user hasn't
    // deliberately picked their own — they stay free to override either way.
    if (!emojiTouched) setEmoji(circleTypeEmojiSuggestions[newType]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Give your circle a name.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const circle = await circlesService.createCircle({
        name: name.trim(),
        type,
        description: description.trim(),
        emoji,
      });
      await refetch();
      navigate(`/circles/${circle.id}`);
    } catch {
      setError("Couldn't create your circle. Try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="font-display text-2xl font-bold text-white">Create a Circle</h1>
      <p className="mt-1 text-sm text-ink-400">
        Bring together the people who matter for this part of your life.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl border border-base-700 bg-base-900 p-6">
        <Field label="Circle Name">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Family" />
        </Field>

        <Field label="Circle Type">
          <Select value={type} onChange={(e) => handleTypeChange(e.target.value)}>
            {circleTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Select>
        </Field>

        <Field label="Description" hint="Optional — what's this circle about?">
          <Textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A short description"
          />
        </Field>

        <Field label="Emoji" hint="We suggested one based on the type — pick your own anytime.">
          <EmojiPicker
            value={emoji}
            onChange={(e) => {
              setEmoji(e);
              setEmojiTouched(true);
            }}
          />
        </Field>

        {error && <p className="text-sm text-circl-coral">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={submitting}>
            {submitting ? "Creating..." : "Create Circle"}
          </Button>
        </div>
      </form>
    </div>
  );
}
