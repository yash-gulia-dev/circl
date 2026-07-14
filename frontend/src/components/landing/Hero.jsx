import { Play } from "lucide-react";
import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import CirclMark from "./CirclMark";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-base-950">
      {/* background photo */}
      <img
        src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1800&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-base-950 via-base-950/85 to-base-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-transparent to-base-950/40" />

      <CirclMark className="absolute right-4 top-1/2 h-[70vh] max-h-[560px] -translate-y-1/2 opacity-90 sm:right-10 lg:right-20" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-12">
        <div className="max-w-xl pt-20">
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl">
            People never
            <br />
            drift <span className="text-gradient">apart.</span>
          </h1>

          <p className="mt-6 max-w-md text-base text-ink-200 sm:text-lg">
            Circl helps you stay close with the people who matter most —
            through every moment, no matter the distance.
          </p>

          <div className="mt-8 flex items-center gap-5">
            <Button as={NavLink} to="/signup" size="md" className="px-6 py-3">
              Get Started
            </Button>
            <button className="flex items-center gap-3 text-sm font-medium text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40">
                <Play size={14} className="ml-0.5 fill-white text-white" />
              </span>
              Watch Video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
