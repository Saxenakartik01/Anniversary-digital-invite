import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Journey from "@/components/sections/Journey";
import Rsvp from "@/components/sections/Rsvp";
import Venue from "@/components/sections/Venue";
import MusicButton from "@/components/ui/MusicButton";

export default function HomePage() {
  return (
    <>
      {/* Desktop-only ambient backdrop behind the centered phone canvas */}
      <div className="desk-bg" aria-hidden>
        <img src="/images/hero-arch.webp" alt="" width={576} height={1024} loading="lazy" decoding="async" />
      </div>

      <main className="phone">
        <Intro />
        <Hero />
        <Journey />
        <Venue />
        <Rsvp />
      </main>
      <MusicButton />
    </>
  );
}
