import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";

export default function LandingPage() {
  return (
    <div className="bg-base-950">
      <Navbar />
      <Hero />
      {/* Features, For Groups, About Us sections are separate routes/
          sections to be built next — kept out of Phase 1's first pass
          so the hero matches the provided design exactly first. */}
    </div>
  );
}
