"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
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

  return (
    <div className="relative min-h-screen">
      <CursorSpotlight />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main className="relative z-10">
        <Hero />
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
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
