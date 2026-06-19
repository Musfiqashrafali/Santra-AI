import type { LucideIcon } from "lucide-react";
import {
  Bot,
  ScanSearch,
  Swords,
  Target,
} from "lucide-react";

export type SentraService = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  href: string;
  icon: LucideIcon;
  highlights: string[];
  steps: string[];
};

export const sentraServices: SentraService[] = [
  {
    id: "scanner",
    title: "Startup Intelligence Scanner",
    tagline: "Validate startup ideas",
    summary:
      "Generate executive summaries, market opportunities, risks, opportunity scores, and founder action plans.",
    description:
      "Input startup idea, industry, country, and target audience to generate startup validation, GTM outputs, risk intelligence, and execution roadmaps.",
    href: "/dashboard",
    icon: ScanSearch,
    highlights: ["Opportunity score", "Validation engine", "Investor readiness", "Founder roadmap"],
    steps: [
      "Open Dashboard from the sidebar.",
      "Enter startup idea, industry, country, and target audience.",
      "Enable Sri Lanka Mode if needed.",
      "Generate Startup Intelligence and review all modules.",
    ],
  },
  {
    id: "competitor-intelligence",
    title: "Competitor Intelligence",
    tagline: "Analyze and differentiate",
    summary:
      "Break down competitor strengths, weaknesses, pricing, positioning, market gaps, and attack strategies.",
    description:
      "Run practical competitor analysis with battle cards, differentiation opportunities, and a clear how-to-win playbook.",
    href: "/analyst",
    icon: Swords,
    highlights: ["Strengths vs weaknesses", "Pricing model", "Battle card", "How to beat this competitor"],
    steps: [
      "Open Competitor IQ from the sidebar.",
      "Enter your competitor and market question.",
      "Review strengths, weaknesses, and positioning outputs.",
      "Use the recommended attack strategy to guide GTM moves.",
    ],
  },
  {
    id: "gtm",
    title: "GTM Command Center",
    tagline: "Launch strategy",
    summary:
      "Generate ICP, customer personas, channels, launch plans, pricing strategy, growth loops, and marketing plans.",
    description:
      "Turn startup intelligence into concrete go-to-market strategy designed for execution in early-stage teams.",
    href: "/dashboard",
    icon: Target,
    highlights: ["ICP", "Acquisition channels", "Pricing", "Growth loops"],
    steps: [
      "Generate a startup intelligence report from the dashboard.",
      "Open the GTM Command Center section.",
      "Review persona, ICP, channels, and launch plan.",
      "Apply 7/30/90/180-day roadmap actions.",
    ],
  },
  {
    id: "advisor",
    title: "AI Startup Advisor",
    tagline: "Ask strategic questions",
    summary:
      "Ask SANTRA AI about viability, pricing, competitors, target markets, GTM strategy, and first 100 customers.",
    description:
      "Interactive advisor for startup strategy decisions with concise, actionable intelligence for founders and startup teams.",
    href: "/chat",
    icon: Bot,
    highlights: ["Viability checks", "Pricing advice", "Market targeting", "First customer strategy"],
    steps: [
      "Open AI Advisor from the sidebar.",
      "Ask one strategic question at a time.",
      "Review the action-oriented response.",
      "Move key findings into your watchlist and founder plan.",
    ],
  },
];

export function getServiceById(id: string) {
  return sentraServices.find((service) => service.id === id);
}
