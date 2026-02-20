import Link from "next/link";
import { DISCIPLINES, EVENTS, TESTIMONIALS } from "@/lib/constants";
import HeroSection from "@/components/sections/HeroSection";
import EventsPreview from "@/components/sections/EventsPreview";
import DisciplinesPreview from "@/components/sections/DisciplinesPreview";
import CommunityHighlight from "@/components/sections/CommunityHighlight";
import JoinCTA from "@/components/sections/JoinCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EventsPreview events={EVENTS.slice(0, 3)} />
      <DisciplinesPreview disciplines={DISCIPLINES} />
      <CommunityHighlight testimonials={TESTIMONIALS} />
      <JoinCTA />
    </>
  );
}
