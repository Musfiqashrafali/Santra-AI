"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Radar, Rocket, ShieldAlert, Target, TrendingUp } from "lucide-react";
import { LiveSignalsPanel } from "@/components/dashboard/live-signals-panel";
import { StartupIntelligenceScanner } from "@/components/dashboard/startup-intelligence-scanner";
import { MetricCard } from "@/components/dashboard/metric-card";
import { WorkspacePage, WorkspacePageHeader, WorkspaceSection } from "@/components/workspace/workspace-page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useDashboardSignals } from "@/hooks/use-dashboard-signals";

export default function DashboardPage() {
  const { signals, source, loading, lastUpdated } = useDashboardSignals();
  const criticalSignals = signals.filter((signal) => signal.severity === "critical").length;
  const competitorSignals = signals.filter((signal) => signal.category === "competitor").length;
  const marketSignals = signals.filter((signal) => signal.category === "market").length;

  const metrics = [
    {
      icon: Lightbulb,
      label: "Idea analysis",
      value: "AI-powered",
      trend: "OpenAI",
      tone: "live" as const,
    },
    {
      icon: Target,
      label: "GTM strategy",
      value: "Full stack",
      trend: "Persona + channels",
      tone: "neutral" as const,
    },
    {
      icon: TrendingUp,
      label: "Opportunity score",
      value: "0–100",
      trend: "SANTRA Score",
      tone: "live" as const,
    },
    {
      icon: Rocket,
      label: "Action plan",
      value: "7/30/90/180",
      trend: "Founder roadmap",
      tone: "neutral" as const,
    },
  ];

  return (
    <WorkspacePage>
      <WorkspacePageHeader
        badge="For founders and GTM teams"
        title="SANTRA AI - Startup Intelligence Operating System"
        description="Turn startup ideas into actionable intelligence for founders, startups, freelancers, accelerators, incubators, and SMEs."
      />

      <WorkspaceSection
        title="Startup Intelligence Scanner"
        description="Enter your startup idea, industry, and market to generate a full intelligence briefing powered by OpenAI."
      >
        <StartupIntelligenceScanner />
      </WorkspaceSection>

      <WorkspaceSection
        title="Platform capabilities"
        description="Everything founders, students, freelancers, startups, and SMEs need to validate and launch startup ideas."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </WorkspaceSection>

      <WorkspaceSection
        title="Live Startup Intelligence"
        description="Real-time startup, competitor, and risk signals flowing from your watchlist and latest analysis runs."
      >
        <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-6" glow>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/35">Intelligence status</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {loading
                    ? "Syncing live startup signals..."
                    : source === "live"
                      ? "Live briefing intelligence online"
                      : source === "monitor"
                        ? "Watchlist-driven intelligence online"
                        : "Preview intelligence mode"}
                </h3>
              </div>
              <Radar className="h-6 w-6 text-sentra-cyan" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <MetricCard
                icon={TrendingUp}
                label="Total signals"
                value={String(signals.length)}
                trend={source === "sample" ? "Preview data" : "Live stream"}
                tone={source === "sample" ? "neutral" : "live"}
              />
              <MetricCard
                icon={Target}
                label="Competitor signals"
                value={String(competitorSignals)}
                trend="Positioning + pricing shifts"
                tone="neutral"
              />
              <MetricCard
                icon={ShieldAlert}
                label="Critical signals"
                value={String(criticalSignals)}
                trend={criticalSignals > 0 ? "Immediate review needed" : "No urgent alerts"}
                tone={criticalSignals > 0 ? "attention" : "live"}
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="neon">
                <Link href="/alerts">
                  Open Startup Watchlist <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/chat">Ask AI Startup Advisor</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-white/42">
              Market signals: {marketSignals}. Data source:{" "}
              {source === "sample" ? "preview intelligence" : source === "monitor" ? "watchlist checks" : "live analysis"}.
            </p>
          </Card>

          <LiveSignalsPanel signals={signals.slice(0, 8)} source={source} loading={loading} lastUpdated={lastUpdated} />
        </div>
      </WorkspaceSection>

      <WorkspaceSection title="Go deeper">
        <div className="grid min-w-0 gap-5 md:grid-cols-2">
          <Card className="p-6" glow>
            <Target className="h-7 w-7 text-sentra-cyan" />
            <h3 className="mt-5 text-2xl font-semibold text-white">GTM Command Center</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Generate customer personas, acquisition channels, launch plans, pricing suggestions, and positioning statements for your startup.
            </p>
          </Card>
          <Card className="p-6" glow>
            <Rocket className="h-7 w-7 text-sentra-cyan" />
            <h3 className="mt-5 text-2xl font-semibold text-white">Founder action plan</h3>
            <p className="mt-3 text-sm leading-6 text-white/55">
              Get dynamic 7-day, 30-day, and 90-day roadmaps tailored to your startup idea and market.
            </p>
            <Button asChild variant="neon" className="mt-5">
              <Link href="/chat">
                Ask SANTRA AI <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Card>
        </div>
      </WorkspaceSection>
    </WorkspacePage>
  );
}
