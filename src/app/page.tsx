import { Suspense } from "react";
import { connection } from "next/server";
import { listProjects } from "@/lib/db";
import { PortfolioShell } from "@/components/PortfolioShell";

async function DynamicPortfolio() {
  await connection();
  const projects = await listProjects();
  return <PortfolioShell projects={projects} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono text-xs text-[var(--fg-muted)]">
          Loading portfolio...
        </div>
      }
    >
      <DynamicPortfolio />
    </Suspense>
  );
}
