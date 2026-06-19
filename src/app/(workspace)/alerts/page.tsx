"use client";

import { Suspense } from "react";
import { MonitorCenter } from "@/components/dashboard/monitor-center";
import { WorkspacePage, WorkspacePageHeader } from "@/components/workspace/workspace-page";

function AlertsPageContent() {
  return (
    <WorkspacePage>
      <WorkspacePageHeader
        badge="Startup Watchlist"
        badgeVariant="cyan"
        title="Monitor what matters for startup growth"
        description="Track competitors, industries, startup trends, and opportunity shifts. SANTRA checks on schedule and when you tap Check now."
      />

      <MonitorCenter />
    </WorkspacePage>
  );
}

export default function AlertsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-white/50">Loading monitors…</p>}>
      <AlertsPageContent />
    </Suspense>
  );
}
