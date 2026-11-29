import {
  bottomRowImages,
  heroDescription,
  heroTitle,
  topRowImages,
} from "../data/hero";
import { navCta, navLinks, logoSrc } from "../data/nav";
import { aboutData } from "../data/about";
import { impactData } from "../data/impact";
import { whatWeDoData } from "../data/whatWeDo";
import { tracksData } from "../data/tracks";
import { eventsData } from "../data/events";
import { Navbar } from "../components/layout/Navbar";
import { AboutSection } from "../components/sections/AboutSection";
import { CommunityImpact } from "../components/sections/CommunityImpact";
import { Hero } from "../components/sections/Hero";
import { WhatWeDo } from "../components/sections/WhatWeDo";
import { TechTracks } from "../components/sections/TechTracks";
import { EventsSection } from "../components/sections/EventsSection";
import { TeamSection } from "../components/sections/TeamSection";
import { teamData } from "../data/team";
import { resourcesData } from "../data/resources";
import { ResourcesHub } from "../components/sections/ResourcesHub";
import { CommunityVoices } from "../components/sections/CommunityVoices";
import { voicesData } from "../data/voices";
import { CTABanner } from "../components/sections/CTABanner";
import { ctaData } from "../data/cta";
import { Footer } from "../components/layout/Footer";
import { FloatingSocialLinks } from "../components/layout/FloatingSocialLinks";
import { footerData } from "../data/footer";

export function Home() {
  return (
    <>
      <Navbar logoSrc={logoSrc} links={navLinks} cta={navCta} />
      <FloatingSocialLinks />
      <main id="main-content">
        <Hero
          title={heroTitle}
          description={heroDescription}
          topRowImages={topRowImages}
          bottomRowImages={bottomRowImages}
        />
        <AboutSection {...aboutData} />
        <CommunityImpact {...impactData} />
        <WhatWeDo {...whatWeDoData} />
        <TechTracks {...tracksData} />
        <EventsSection {...eventsData} />
        <TeamSection {...teamData} />
        <ResourcesHub {...resourcesData} />
        <CommunityVoices {...voicesData} />
        <CTABanner {...ctaData} />
      </main>
      <Footer {...footerData} />
    </>
  );
}
