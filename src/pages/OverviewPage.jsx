import EcosystemIntroSection from '../components/sections/EcosystemIntroSection.jsx';
import MarqueeRibbons from '../components/sections/MarqueeRibbons.jsx';
import MissionSection from '../components/sections/MissionSection.jsx';
import PanaceaSection from '../components/sections/PanaceaSection.jsx';
import ServicesSection from '../components/sections/ServicesSection.jsx';
import NetworkSection from '../components/sections/NetworkSection.jsx';
import ConciergeSection from '../components/sections/ConciergeSection.jsx';

export default function OverviewPage() {
  return (
    <div className="w-full relative z-10 flex flex-col">
      {/* 0. Opening Ecosystem Intro (Royal Plum-Violet Gradient + Interactive Orbital SVG) */}
      <EcosystemIntroSection />

      {/* 0.5 Crossed Diagonal Marquee Ribbons Below Hero */}
      <MarqueeRibbons />

      {/* 1. Lavender-White Mission Chapter with Scroll-Darkening Manifesto & Bento Stats */}
      <MissionSection />

      {/* 2. Midnight-Purple Care Loop & Live Patient Queue Simulator */}
      <PanaceaSection />

      {/* 3. Lavender-White 24-Service Architecture Bento Matrix */}
      <ServicesSection />

      {/* 4. Midnight-Purple Orbital Ecosystem & Plugins Social Constellation */}
      <NetworkSection />

      {/* 5. Vibrant Purple-to-Magenta Contact Us Closing Card */}
      <ConciergeSection />
    </div>
  );
}
