import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Input from "../ui/Input";
import Button from "../ui/Button";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function ImportantDatesEditor({ dates, onAdd, onRemove }) {
  const [label, setLabel] = useState("");
  const [date, setDate] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    if (!label.trim() || !date) return;
    await onAdd({ label: label.trim(), date: new Date(date).toISOString() });
    setLabel("");
    setDate("");
  }

  return (
    <div className="space-y-3">
      {dates.map((d) => (
        <div
          key={d.id}
          className="flex items-center justify-between rounded-xl border border-base-700 bg-base-800 px-4 py-2.5"
        >
          <div>
            <p className="text-sm font-medium text-ink-50">{d.label}</p>
            <p className="text-xs text-ink-500">{formatDate(d.date)}</p>
          </div>
          <button
            onClick={() => onRemove(d.id)}
            className="rounded-lg p-1.5 text-ink-500 hover:bg-base-700 hover:text-circl-coral"
            aria-label={`Remove ${d.label}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}

      <form onSubmit={handleAdd} className="flex flex-col gap-2 sm:flex-row">
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. Mom's Birthday"
          className="flex-1"
        />
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="sm:w-44" />
        <Button type="submit" variant="secondary" size="sm">
          <Plus size={15} />
          Add
        </Button>
      </form>
    </div>
  );
}
