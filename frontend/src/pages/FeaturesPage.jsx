import { MessageCircle, Image, CalendarDays, Smile, Users, Bell } from "lucide-react";
import MarketingPageShell from "../components/marketing/MarketingPageShell";

const FEATURES = [
  { icon: Users, title: "Circles", desc: "Private spaces for family, friends, or teams — everything happens inside one." },
  { icon: MessageCircle, title: "Chat", desc: "Text and photo messages, typing indicators, and online status, per circle." },
  { icon: Image, title: "Memories", desc: "Save the photos and moments worth keeping, with who shared them and when." },
  { icon: Smile, title: "Daily Check-Ins", desc: "A quick mood and note each day, woven right into your activity feed." },
  { icon: CalendarDays, title: "Calendar", desc: "Birthdays, anniversaries, and events — populated automatically from your dates." },
  { icon: Bell, title: "Notifications", desc: "Know the moment someone joins, shares, or has something coming up." },
];

export default function FeaturesPage() {
  return (
    <MarketingPageShell
      eyebrow="Features"
      title="Everything you need to stay close."
      description="Circl brings chat, memories, check-ins, and your calendar together — built around the people, not the feed."
    >
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-base-700 bg-base-900 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-circl-gradient">
              <Icon size={20} className="text-white" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1.5 text-sm text-ink-400">{desc}</p>
          </div>
        ))}
      </div>
    </MarketingPageShell>
  );
}
