"use client";

import Particles from "@/components/Particles";
import EasterEggs from "@/components/easter-eggs";
import ElasticCursor from "@/components/ui/ElasticCursor";
import RadialMenu from "@/components/radial-menu/index";
import PortfolioChatbot from "@/components/portfolio-chatbot";

export default function AppOverlays() {
  return (
    <>
      <Particles
        className="fixed inset-0 -z-10 animate-fade-in"
        quantity={40}
      />
      <EasterEggs />
      <ElasticCursor />
      <RadialMenu />
      <PortfolioChatbot />
    </>
  );
}
