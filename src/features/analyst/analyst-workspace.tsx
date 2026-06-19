"use client";

import { WorldEngineStudio } from "@/features/world-engine/world-engine-studio";
import { WorkspacePage, WorkspacePageHeader } from "@/components/workspace/workspace-page";

export function AnalystWorkspace() {
  return (
    <WorkspacePage>
      <WorkspacePageHeader
        badge="AI Startup Advisor"
        title="Competitor Intelligence Center"
        description="Run deep startup and competitor investigations, compare positioning, and generate strategic action guidance."
      />
      <WorldEngineStudio />
    </WorkspacePage>
  );
}
