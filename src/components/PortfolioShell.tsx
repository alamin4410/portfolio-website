"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { ScrollExperience } from "@/components/ScrollExperience";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectGrid } from "@/components/ProjectGrid";
import { AutomationSandbox } from "@/components/AutomationSandbox";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { GitHubPulse } from "@/components/GitHubPulse";
import { ExperienceAndSkills } from "@/components/ExperienceAndSkills";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { TelemetryFooter } from "@/components/TelemetryFooter";
import { CommandPalette } from "@/components/CommandPalette";
import { AiAssistant } from "@/components/AiAssistant";

export function PortfolioShell({ projects }: { projects: ProjectItem[] }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const selectedIndex = selectedProject
    ? projects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const handlePrevProject = () => {
    if (projects.length === 0 || selectedIndex === -1) return;
    const prevIdx = (selectedIndex - 1 + projects.length) % projects.length;
    setSelectedProject(projects[prevIdx]);
  };

  const handleNextProject = () => {
    if (projects.length === 0 || selectedIndex === -1) return;
    const nextIdx = (selectedIndex + 1) % projects.length;
    setSelectedProject(projects[nextIdx]);
  };

  return (
    <div className="relative min-h-screen">
      <ScrollExperience />
      <CursorSpotlight />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="relative z-10">
        <Hero />
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <ServicesSection />
          <ProjectGrid projects={projects} onSelectProject={setSelectedProject} />
          <AutomationSandbox />
          <GitHubPulse />
          <ExperienceAndSkills />
          <Testimonials />
          <ContactSection />
          <TelemetryFooter onOpenCommand={() => setCommandOpen(true)} />
        </div>
      </main>

      <ProjectDrawer
        project={selectedProject}
        currentIndex={selectedIndex}
        totalCount={projects.length}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        projects={projects}
        onSelectProject={setSelectedProject}
      />

      <AiAssistant />
    </div>
  );
}
