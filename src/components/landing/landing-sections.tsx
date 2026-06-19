"use client";

import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  Globe,
  Lightbulb,
  MapPin,
  Rocket,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import { LandingAuthLink } from "@/components/landing/landing-auth-link";
import { MotionSection } from "@/components/shared/motion-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { sentraServices } from "@/data/our-services";
import { SENTRA_HOME } from "@/lib/landing/auth-links";
import { cn } from "@/lib/utils";

// Animated score bar
function ScoreBar({ value, color = "cyan", delay = 0 }: { value: number; color?: "cyan" | "violet" | "pink"; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const colorMap = {
    cyan: "from-sentra-cyan to-sentra-violet",
    violet: "from-sentra-violet to-sentra-pink",
    pink: "from-sentra-pink to-sentra-violet",
  };
  return (
    <div ref={ref} className="h-1.5 overflow-hidden rounded-full bg-white/10">
      <motion.div
        className={cn("h-full rounded-full bg-gradient-to-r", colorMap[color])}
        initial={{ width: 0 }}
        animate={inView ? { width: `${value}%` } : { width: 0 }}
        transition={{ delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

// Stagger list item
function StaggerItem({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-start gap-3 text-sm leading-6 text-white/62"
    >
      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sentra-cyan" />
      {children}
    </motion.li>
  );
}

// Feature bento card
function BentoCard({
  icon: Icon, title, body, badge, className, glow = false, accent = "cyan",
}: {
  icon: React.FC<React.SVGProps<SVGSVGElement>>; title: string; body: string; badge?: string; className?: string; glow?: boolean; accent?: "cyan" | "violet" | "pink";
}) {
  const accentMap = { cyan: "text-sentra-cyan", violet: "text-sentra-violet", pink: "text-pink-300" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className={cn("cyber-card group h-full p-6 transition", className)} glow={glow}>
        <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.07] border border-white/10">
          <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", accentMap[accent])} />
        </div>
        {badge && (
          <span className="mb-3 inline-block rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-white/40">
            {badge}
          </span>
        )}
        <h3 className="text-lg font-semibold text-white leading-snug">{title}</h3>
        <p className="mt-2.5 text-sm leading-6 text-white/52">{body}</p>
      </Card>
    </motion.div>
  );
}

// Section divider with label
function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 py-2">
      <div className="h-px flex-1 bg-white/[0.07]" />
      <span className="type-caption text-white/25">{label}</span>
      <div className="h-px flex-1 bg-white/[0.07]" />
    </div>
  );
}

// Workflow step card
function WorkflowStep({ step, index }: { step: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3.5 transition hover:border-sentra-cyan/25 hover:bg-white/[0.06]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sentra-cyan/10 border border-sentra-cyan/20">
        <Workflow className="h-4 w-4 text-sentra-cyan" />
      </span>
      <span className="min-w-0 flex-1 text-sm font-medium text-white">{step}</span>
      <span className="shrink-0 text-xs font-bold text-white/20">0{index + 1}</span>
    </motion.div>
  );
}

const features = [
  {
    icon: Lightbulb, title: "Startup Intelligence Scanner",
    body: "Analyze startup ideas and identify opportunities, competitors, risks, and growth potential with AI.",
    badge: "Core Module", accent: "cyan" as const,
  },
  {
    icon: Target, title: "GTM Command Center",
    body: "Generate customer personas, acquisition channels, launch plans, and pricing strategies.",
    badge: "Strategy", accent: "violet" as const,
  },
  {
    icon: TrendingUp, title: "Opportunity Scoring Engine",
    body: "Evaluate market potential, competition level, execution difficulty, and growth opportunity.",
    badge: "Analytics", accent: "cyan" as const,
  },
  {
    icon: Sparkles, title: "Founder Intelligence Briefings",
    body: "Generate executive summaries, startup recommendations, and actionable growth plans.",
    badge: "AI Reports", accent: "pink" as const,
  },
];

const workflowSteps = [
  "Enter your startup idea and target market",
  "SANTRA analyzes market opportunities with AI",
  "Generate competitor landscape and risk profile",
  "Score your opportunity out of 100",
  "Receive founder action plan with roadmap",
];

const scoreMetrics = [
  { label: "Market Potential", value: 90, color: "cyan" as const },
  { label: "Growth Opportunity", value: 88, color: "cyan" as const },
  { label: "Competition Level", value: 65, color: "violet" as const },
  { label: "Execution Difficulty", value: 55, color: "violet" as const },
];

const sriLankaInsights = [
  "Local customer behavior insights",
  "SME market opportunities",
  "Facebook, WhatsApp & TikTok marketing",
  "Local pricing recommendations",
  "University startup pathways",
  "Sri Lankan launch strategies",
  "Tailor advice for LK founders",
];

const stackItems = [
  { icon: Shield, name: "Secure Authentication", detail: "Supabase auth with protected API routes and session checks." },
  { icon: Zap, name: "Rate-Limited APIs", detail: "Request throttling and server-side validation for safer production traffic." },
  { icon: Brain, name: "Workspace Persistence", detail: "Saved reports, watchlists, and history with cloud-ready storage patterns." },
  { icon: CheckCircle2, name: "Audit-Friendly Flows", detail: "Structured reports, monitor timelines, and consistent action tracking." },
];

const technologyStack = [
  { name: "OpenAI", color: "text-sentra-cyan", detail: "Intelligence generation, market analysis, GTM planning, and AI recommendations." },
  { name: "Supabase", color: "text-violet-300", detail: "Authentication, report storage, and workspace persistence." },
  { name: "Next.js", color: "text-white", detail: "Modern high-performance application framework with App Router." },
  { name: "Tailwind CSS", color: "text-sentra-cyan", detail: "Responsive design system and user interface." },
];

const actionPlan = {
  next7: ["Validate your audience", "Create a landing page", "Conduct customer interviews"],
  next30: ["Launch MVP to users", "Collect user feedback", "Start content marketing"],
  next90: ["Scale user acquisition", "Improve core product", "Build strategic partnerships"],
};

export function LandingSections() {
  return (
    <>
      {/* PLATFORM SECTION */}
      <MotionSection id="platform" className="container py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Badge variant="violet">Command Center</Badge>
            <h2 className="type-display-lg mt-4 max-w-3xl heading-gradient-sweep">
              A command center for startup intelligence.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-white/48">
            SANTRA AI transforms startup ideas into structured intelligence, GTM strategies, and founder action plans.
          </p>
        </div>

        {/* Bento grid layout */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <BentoCard key={feature.title} {...feature} glow />
          ))}
        </div>

        {/* Stats bento row */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Card className="cyber-card p-6 md:col-span-2" glow>
            <div className="flex items-center gap-3 mb-4">
              <Globe className="h-5 w-5 text-sentra-cyan" />
              <p className="text-sm font-semibold text-white">Global Intelligence Coverage</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Markets Analyzed", value: "48+" },
                { label: "Industries Covered", value: "12+" },
                { label: "Ideas Processed", value: "500+" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 text-center">
                  <p className="text-2xl font-bold text-white heading-gradient-sweep">{stat.value}</p>
                  <p className="mt-1 text-xs text-white/40">{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="cyber-card p-6" glow>
            <div className="flex items-center gap-3 mb-4">
              <Zap className="h-5 w-5 text-sentra-cyan" />
              <p className="text-sm font-semibold text-white">Performance</p>
            </div>
            <div className="space-y-4">
              {[
                { label: "Analysis Speed", value: 92 },
                { label: "Accuracy Rate", value: 94 },
                { label: "User Satisfaction", value: 88 },
              ].map((item, i) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-white/50">{item.label}</span>
                    <span className="font-semibold text-white">{item.value}%</span>
                  </div>
                  <ScoreBar value={item.value} delay={i * 0.15} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </MotionSection>

      <SectionDivider label="WORKFLOW" />

      {/* INTELLIGENCE WORKFLOW */}
      <MotionSection id="intelligence" className="container py-24">
        <Card className="overflow-hidden p-8 md:p-10" glow>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Badge variant="cyan">Autonomous Workflow</Badge>
              <h2 className="type-heading-lg mt-4 text-white">From startup idea to growth strategy.</h2>
              <p className="mt-4 text-base leading-7 text-white/50">
                Enter your idea, analyze the market, generate GTM strategy, score the opportunity, and build your founder action plan — all in one workspace.
              </p>
              <Button asChild variant="neon" size="lg" className="mt-7 group">
                <LandingAuthLink href={SENTRA_HOME}>
                  Start Intelligence Run
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </LandingAuthLink>
              </Button>
            </div>
            <div className="grid gap-3">
              {workflowSteps.map((step, index) => (
                <WorkflowStep key={step} step={step} index={index} />
              ))}
            </div>
          </div>
        </Card>
      </MotionSection>

      <SectionDivider label="SCORING ENGINE" />

      {/* OPPORTUNITY SCORE + ACTION PLAN side by side */}
      <MotionSection id="opportunity" className="container py-24">
        <div className="grid gap-5 xl:grid-cols-2">
          {/* Score card */}
          <div>
            <div className="mb-8">
              <Badge variant="cyan">Opportunity Score Engine</Badge>
              <h2 className="type-heading-lg mt-4 text-white">Score your startup out of 100.</h2>
              <p className="mt-3 text-white/50">Evaluate market potential, competition, execution difficulty, and growth opportunity with a single composite score.</p>
            </div>
            <Card className="cyber-card p-6" glow>
              <div className="grid gap-4 sm:grid-cols-2 mb-5">
                {scoreMetrics.map((metric, i) => (
                  <div key={metric.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-sm text-white/60">{metric.label}</span>
                      <span className="text-base font-bold text-white">{metric.value}</span>
                    </div>
                    <ScoreBar value={metric.value} color={metric.color} delay={i * 0.15} />
                  </div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-sentra-cyan/25 bg-gradient-to-br from-sentra-cyan/10 to-sentra-violet/10 px-5 py-5 text-center"
              >
                <p className="type-caption text-sentra-cyan/60">SANTRA SCORE</p>
                <p className="mt-2 text-5xl font-black text-white heading-gradient-sweep">84<span className="text-xl text-white/30">/100</span></p>
                <p className="mt-2 text-sm text-white/45">Strong Market Opportunity — Validated</p>
              </motion.div>
            </Card>
          </div>

          {/* Action plan */}
          <div>
            <div className="mb-8">
              <Badge variant="violet">Founder Action Plan</Badge>
              <h2 className="type-heading-lg mt-4 text-white">Dynamic roadmaps for every idea.</h2>
              <p className="mt-3 text-white/50">AI-generated step-by-step execution plans tailored to your startup, market, and timeline.</p>
            </div>
            <div className="grid gap-4">
              {[
                { period: "Next 7 Days", items: actionPlan.next7, color: "border-sentra-cyan/20 bg-sentra-cyan/5" },
                { period: "Next 30 Days", items: actionPlan.next30, color: "border-violet-300/20 bg-violet-300/5" },
                { period: "Next 90 Days", items: actionPlan.next90, color: "border-pink-300/20 bg-pink-300/5" },
              ].map(({ period, items, color }, pIdx) => (
                <motion.div
                  key={period}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: pIdx * 0.1, duration: 0.55 }}
                  className={cn("rounded-2xl border p-4", color)}
                >
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-white/40">{period}</p>
                  <ul className="grid gap-1.5">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-white/65">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sentra-cyan/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <SectionDivider label="SCANNER + GTM" />

      {/* SCANNER + GTM double section */}
      <MotionSection id="scanner" className="container py-24">
        <div className="grid gap-5 xl:grid-cols-2">
          {/* Scanner */}
          <div>
            <Badge variant="cyan">Startup Intelligence Scanner</Badge>
            <h2 className="type-heading-lg mt-4 max-w-2xl text-white">Analyze any startup idea with AI.</h2>
            <p className="mt-3 mb-6 text-white/50">Enter your startup idea, industry, and country to generate a full intelligence briefing instantly.</p>
            <Card className="cyber-card p-6" glow>
              <p className="type-caption text-white/35 mb-3">Inputs</p>
              <div className="grid gap-2 mb-4">
                {["Your startup idea", "Industry / vertical", "Target country"].map((input) => (
                  <div key={input} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm text-white/65">
                    <span className="h-1.5 w-1.5 rounded-full bg-sentra-cyan/50 shrink-0" />
                    {input}
                  </div>
                ))}
              </div>
              <div className="mb-4 rounded-xl border border-sentra-cyan/20 bg-[rgba(83,244,255,0.07)] px-4 py-2.5 text-sm text-sentra-cyan/80 flex items-center gap-2">
                <span className="live-dot" />
                Sri Lanka Market Mode available
              </div>
              <p className="type-caption text-white/30 mb-3">Output Reports</p>
              <ul className="grid gap-1.5">
                {["Executive Summary", "Market Opportunities", "Competitor Analysis", "Risk Assessment", "Growth Potential"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/60">
                    <Sparkles className="h-3 w-3 text-sentra-cyan/60 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* GTM */}
          <div>
            <Badge variant="violet">GTM Command Center</Badge>
            <h2 className="type-heading-lg mt-4 max-w-2xl text-white">Go-to-market strategy, generated.</h2>
            <p className="mt-3 mb-6 text-white/50">Generate comprehensive go-to-market plans with personas, channels, pricing, and positioning — all tailored to your startup.</p>
            <Card className="cyber-card p-6 flex flex-col" glow>
              <p className="type-caption text-white/30 mb-4">GTM Outputs Generated</p>
              <ul className="grid gap-3">
                {[
                  { label: "Customer Persona", detail: "Detailed ICP with demographics and pain points" },
                  { label: "Acquisition Channels", detail: "Ranked channels with estimated CAC and reach" },
                  { label: "Launch Plan", detail: "Phase-by-phase go-to-market execution playbook" },
                  { label: "Pricing Suggestions", detail: "Competitive pricing strategy and tier structure" },
                  { label: "Positioning Statement", detail: "Unique value proposition and differentiation" },
                ].map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/60" />
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-white/40 mt-0.5">{item.detail}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </MotionSection>

      <SectionDivider label="SRI LANKA MODE" />

      {/* SRI LANKA MODE */}
      <MotionSection id="sri-lanka" className="container py-24">
        <Card className="overflow-hidden p-8 md:p-12" glow>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Badge variant="cyan">Sri Lanka Market Mode</Badge>
              <h2 className="type-heading-lg mt-4 max-w-2xl text-white">
                Tailored intelligence for Sri Lankan founders.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/52">
                Enable Sri Lanka Market Mode for local customer behavior insights, SME opportunities, platform-specific marketing strategies, and launch plans built for the LK market.
              </p>
              <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                {sriLankaInsights.map((item, i) => (
                  <StaggerItem key={item} index={i}>{item}</StaggerItem>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-full bg-sentra-cyan/15 blur-3xl" />
                <MapPin className="relative h-24 w-24 text-sentra-cyan" />
              </motion.div>
              <p className="mt-6 text-center text-sm text-white/40">
                SANTRA AI is built for the global stage,<br />with deep local intelligence for Sri Lanka.
              </p>
            </div>
          </div>
        </Card>
      </MotionSection>

      <SectionDivider label="OUR SERVICES" />

      {/* SERVICES PREVIEW */}
      <MotionSection id="services-preview" className="container py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Badge variant="cyan">Our Services</Badge>
            <h2 className="type-heading-lg mt-4 max-w-3xl text-white">
              Startup intelligence services in one workspace.
            </h2>
          </div>
          <Button asChild variant="ghost" className="shrink-0">
            <a href="/services">
              View all services
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {sentraServices.slice(0, 4).map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <Card className="cyber-card h-full p-6" glow>
                <span className="mb-5 inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sentra-cyan/15 to-sentra-violet/10 border border-sentra-cyan/20">
                  <service.icon className="h-5 w-5 text-sentra-cyan" />
                </span>
                <p className="mb-1 text-[10px] uppercase tracking-[0.22em] text-white/30">{service.tagline}</p>
                <h3 className="text-lg font-semibold leading-snug text-white">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-white/50">{service.summary}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </MotionSection>

      <SectionDivider label="TECHNOLOGY" />

      {/* TECH STACK */}
      <MotionSection className="container py-24">
        <div className="mb-10 text-center">
          <Badge variant="default">Technology Stack</Badge>
          <h2 className="type-heading-lg mt-4 text-white">Built with world-class technology.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {technologyStack.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
            >
              <Card className="cyber-card p-6 text-center" glow>
                <p className={cn("text-2xl font-black", item.color)}>{item.name}</p>
                <p className="mt-3 text-sm leading-6 text-white/45">{item.detail}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </MotionSection>

      <SectionDivider label="TRUST & SECURITY" />

      {/* INTEGRATIONS / TRUST */}
      <MotionSection id="integrations" className="container py-24">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
          <Card className="p-8 md:p-10" glow>
            <Bot className="h-10 w-10 text-sentra-cyan mb-6" />
            <Badge variant="cyan" className="mb-5">Built for Founders, Startups &amp; SMEs</Badge>
            <h2 className="type-heading-lg text-white">Startup intelligence that moves at founder speed.</h2>
            <p className="mt-5 text-lg leading-8 text-white/52">
              SANTRA AI helps entrepreneurs validate ideas, analyze competitors, discover market opportunities,
              generate GTM strategies, and create actionable growth plans using OpenAI.
            </p>
            <p className="mt-5 text-sm text-white/38">
              Sign in, open the dashboard, and generate your first intelligence briefing in minutes.
            </p>
            <div className="mt-7 flex gap-3">
              <Button asChild variant="neon" size="lg" className="group">
                <LandingAuthLink href={SENTRA_HOME}>
                  Start Free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </LandingAuthLink>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="/services">Explore Services</a>
              </Button>
            </div>
          </Card>
          <Card className="p-6" glow>
            <p className="type-caption text-white/35 mb-6">Trust &amp; Security</p>
            <div className="grid gap-3">
              {stackItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09 }}
                  className="flex gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3"
                >
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-sentra-cyan/70" />
                  <div>
                    <p className="text-sm font-medium text-white">{item.name}</p>
                    <p className="mt-0.5 text-xs leading-5 text-white/38">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </MotionSection>

      {/* FINAL CTA */}
      <MotionSection className="container pb-24 pt-10">
        <Card className="relative overflow-hidden p-10 text-center md:p-20" glow>
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(83,244,255,0.07),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.07),transparent_50%)] animate-border-flow" />
          <div className="intelligence-grid absolute inset-0 opacity-20" />
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-sentra-cyan/25 bg-sentra-cyan/10"
            >
              <Rocket className="h-7 w-7 text-sentra-cyan" />
            </motion.div>
            <Badge variant="cyan">International Hackathon Build</Badge>
            <h2 className="type-display-lg mx-auto mt-5 max-w-3xl heading-gradient-sweep">
              Launch smarter startups with AI intelligence.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/48">
              Validate ideas, discover opportunities, understand competitors, and generate actionable growth strategies in seconds.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" variant="neon" className="group">
                <LandingAuthLink href={SENTRA_HOME}>
                  Generate Intelligence Briefing
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </LandingAuthLink>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href="/services">View All Services</a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-white/28">
              {["Free to start", "No credit card required", "AI-powered analysis", "Sri Lanka market mode"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-sentra-cyan/50" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </MotionSection>
    </>
  );
}
