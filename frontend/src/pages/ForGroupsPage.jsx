import MarketingPageShell from "../components/marketing/MarketingPageShell";

const GROUPS = [
  { emoji: "❤️", name: "Family", desc: "Keep everyone in the loop across distance and time zones." },
  { emoji: "👬", name: "Friend groups", desc: "The group chat that actually remembers your best moments." },
  { emoji: "💼", name: "Work teams", desc: "A lighter, more personal space alongside your usual tools." },
  { emoji: "🏠", name: "Roommates", desc: "Plans, check-ins, and inside jokes, all in one circle." },
];

export default function ForGroupsPage() {
  return (
    <MarketingPageShell
      eyebrow="For Groups"
      title="Built for every circle in your life."
      description="Whatever the group, Circl adapts — same private space, same tools, tuned to who you're with."
    >
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {GROUPS.map((g) => (
          <div key={g.name} className="flex items-start gap-4 rounded-2xl border border-base-700 bg-base-900 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-base-800 text-2xl">
              {g.emoji}
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">{g.name}</h3>
              <p className="mt-1 text-sm text-ink-400">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </MarketingPageShell>
  );
}
