"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import SkillsKeyboard3D from "../skills-keyboard-3d";

const SkillsSection = () => {
  return (
    <SectionWrapper id="skills" className="w-full min-h-screen py-20 flex flex-col justify-center">
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc="(hover, click, or press a key)"
        className="mb-10"
      />
      <SkillsKeyboard3D />
    </SectionWrapper>
  );
};

export default SkillsSection;
