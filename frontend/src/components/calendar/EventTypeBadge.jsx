import { Cake, PartyPopper, Heart } from "lucide-react";

const META = {
  birthday: { icon: Cake, label: "Birthday", tint: "bg-circl-orange/15 text-circl-orange" },
  anniversary: { icon: Heart, label: "Anniversary", tint: "bg-circl-coral/15 text-circl-coral" },
  event: { icon: PartyPopper, label: "Event", tint: "bg-circl-blue/15 text-circl-blue" },
};

export default function EventTypeBadge({ type }) {
  const meta = META[type] ?? META.event;
  const Icon = meta.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${meta.tint}`}>
      <Icon size={13} />
      {meta.label}
    </span>
  );
}
