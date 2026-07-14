import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { profileService } from "../services/profileService";
import { useFetch } from "../hooks/useFetch";
import Avatar from "../components/ui/Avatar";
import Field from "../components/ui/Field";
import Input from "../components/ui/Input";
import Textarea from "../components/ui/Textarea";
import Button from "../components/ui/Button";
import Panel from "../components/ui/Panel";
import Skeleton from "../components/ui/Skeleton";
import ImportantDatesEditor from "../components/settings/ImportantDatesEditor";

function toDateInputValue(iso) {
  if (!iso) return "";
  return new Date(iso).toISOString().slice(0, 10);
}

export default function SettingsPage() {
  const { user, status, refetch } = useUser();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState(null);

  const { data: importantDates, refetch: refetchDates } = useFetch(
    () => profileService.getImportantDates(),
    []
  );

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        avatarUrl: user.avatarUrl,
        bio: user.bio ?? "",
        birthday: toDateInputValue(user.birthday),
        anniversary: toDateInputValue(user.anniversary),
      });
    }
  }, [user]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await profileService.updateProfile({
        name: form.name,
        avatarUrl: form.avatarUrl,
        bio: form.bio,
        birthday: form.birthday ? new Date(form.birthday).toISOString() : null,
        anniversary: form.anniversary ? new Date(form.anniversary).toISOString() : null,
      });
      await refetch();
      setSavedAt(Date.now());
    } finally {
      setSaving(false);
    }
  }

  if (status === "loading" || !form) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-sm text-ink-400">Keep your profile and dates up to date.</p>
      </div>

      <Panel title="Profile">
        <form onSubmit={handleSave} className="mt-3 space-y-4">
          <div className="flex items-center gap-4">
            <Avatar src={form.avatarUrl} alt={form.name} size={64} ring />
            <div className="flex-1">
              <Field label="Display picture URL">
                <Input
                  value={form.avatarUrl}
                  onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
                  placeholder="https://..."
                />
              </Field>
            </div>
          </div>

          <Field label="Name">
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>

          <Field label="Bio" hint="A short line people see on your profile.">
            <Textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Tell your circles a bit about you"
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Birthday">
              <Input
                type="date"
                value={form.birthday}
                onChange={(e) => setForm({ ...form, birthday: e.target.value })}
              />
            </Field>
            <Field label="Anniversary">
              <Input
                type="date"
                value={form.anniversary}
                onChange={(e) => setForm({ ...form, anniversary: e.target.value })}
              />
            </Field>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button type="submit" size="sm" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </Button>
            {savedAt && <span className="text-xs text-emerald-400">Saved</span>}
          </div>
        </form>
      </Panel>

      <Panel title="Important Personal Dates">
        <p className="mb-3 mt-1 text-xs text-ink-500">
          These automatically show up in your Calendar and Upcoming Events.
        </p>
        <ImportantDatesEditor
          dates={importantDates ?? []}
          onAdd={(payload) => profileService.addImportantDate(payload).then(refetchDates)}
          onRemove={(id) => profileService.removeImportantDate(id).then(refetchDates)}
        />
      </Panel>
    </div>
  );
}
