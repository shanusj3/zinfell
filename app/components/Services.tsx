import { homeContent } from "@/data/siteContent";
import SectionEyebrow from "./SectionEyebrow";
import { MessageSquare, Zap, ShieldCheck, FileText, Check, Database, Lock, Activity, Sparkles, Terminal } from "lucide-react";

/* Card 1 Visual: Custom B2B AI Agents (Frosted Code-Mixed Input Panel with 3 White Pills & Wavy Thread) */
function AgentIllustration() {
  return (
    <div className="relative w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#ffd8eb] via-[#f3e4ff] to-[#dbeafe] flex items-center justify-center p-3 select-none">
      {/* Decorative subtle wavy connecting line */}
      <svg
        viewBox="0 0 240 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      >
        <path
          d="M0 60C50 60 40 120 100 120C160 120 180 80 240 80"
          stroke="#c084fc"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
      </svg>

      {/* Frosted Glass Container (Matching Reference Card 1) */}
      <div className="relative z-10 w-full max-w-[215px] rounded-[18px] bg-white/45 backdrop-blur-md border border-white/70 p-3">
        <p className="text-[10px] font-semibold tracking-wide text-neutral-800 text-center mb-2.5">
          Autonomous Agent Core
        </p>

        {/* 3 White Mini Cards */}
        <div className="grid grid-cols-3 gap-1.5">
          {/* Pill 1 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
              <MessageSquare className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">Omni</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">Slack & Web</p>
            </div>
          </div>

          {/* Pill 2 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-rose-50 text-rose-500">
              <Zap className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">Instant</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">&lt;50ms</p>
            </div>
          </div>

          {/* Pill 3 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-blue-600">
              <ShieldCheck className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">Qualified</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">CRM Ready</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Card 2 Visual: Embedded AI for B2B SaaS (Top Prompt Card to Bottom Localized Output with Badges) */
function SaasIllustration() {
  return (
    <div className="relative w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#dbeafe] via-[#e0e7ff] to-[#ede9fe] flex flex-col items-center justify-center p-3 select-none">
      {/* Top Frosted Input/Prompt Card */}
      <div className="relative z-10 w-full max-w-[210px] rounded-[14px] bg-white/50 backdrop-blur-md border border-white/70 p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-medium text-neutral-700 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-indigo-500" /> User Prompt
          </span>
          <span className="text-[7.5px] text-neutral-400 font-mono">in-app</span>
        </div>
        <div className="h-2 w-3/4 rounded bg-indigo-200/50 mb-1" />
        <div className="h-1.5 w-1/2 rounded bg-indigo-100/60" />
      </div>

      {/* Dotted Vertical Connector Line */}
      <div className="w-[1.5px] h-4 border-l border-dashed border-indigo-400/50 my-1" />

      {/* Bottom White Output Pill (Matching Reference Card 2) */}
      <div className="relative z-10 w-full max-w-[210px] rounded-full bg-white px-3 py-2 border border-black/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Terminal className="h-2.5 w-2.5" />
          </div>
          <div>
            <p className="text-[9px] font-bold text-neutral-900 leading-none">Copilot Action</p>
            <p className="text-[7.5px] text-neutral-500 leading-none mt-0.5">Automated Query</p>
          </div>
        </div>

        {/* Green Verified Badges */}
        <div className="flex flex-col gap-1 items-end">
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-700 text-white px-1.5 py-0.5 text-[7px] font-medium leading-none">
            <Check className="h-2 w-2 stroke-[3]" /> Verified
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-800 text-white px-1.5 py-0.5 text-[7px] font-medium leading-none">
            <Check className="h-2 w-2 stroke-[3]" /> Executed
          </span>
        </div>
      </div>
    </div>
  );
}

/* Card 3 Visual: Document & Knowledge Intelligence (Document Scan to Structured Verified Output) */
function KnowledgeIllustration() {
  return (
    <div className="relative w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#fef3c7] via-[#ffedd5] to-[#f0fdf4] flex flex-col items-center justify-center p-3 select-none">
      {/* Top Document Card */}
      <div className="relative z-10 w-full max-w-[210px] rounded-[14px] bg-white/55 backdrop-blur-md border border-white/75 p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-medium text-neutral-700 flex items-center gap-1">
            <FileText className="w-2.5 h-2.5 text-amber-600" /> Contract / Invoice
          </span>
          <span className="text-[7.5px] text-amber-700 font-mono">PDF</span>
        </div>
        <div className="h-2 w-5/6 rounded bg-amber-200/60 mb-1" />
        <div className="h-1.5 w-3/5 rounded bg-amber-100/70" />
      </div>

      {/* Dotted Vertical Connector Line */}
      <div className="w-[1.5px] h-4 border-l border-dashed border-amber-400/60 my-1" />

      {/* Bottom Structured Output Pill */}
      <div className="relative z-10 w-full max-w-[210px] rounded-full bg-white px-3 py-2 border border-black/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-5 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
            <Database className="h-2.5 w-2.5" />
          </div>
          <div>
            <p className="text-[9px] font-bold text-neutral-900 leading-none">Structured Data</p>
            <p className="text-[7.5px] text-neutral-500 leading-none mt-0.5">Citation Backed</p>
          </div>
        </div>

        {/* Green Status Badges */}
        <div className="flex flex-col gap-1 items-end">
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-700 text-white px-1.5 py-0.5 text-[7px] font-medium leading-none">
            <Check className="h-2 w-2 stroke-[3]" /> 99.8% Grounded
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-800 text-white px-1.5 py-0.5 text-[7px] font-medium leading-none">
            <Check className="h-2 w-2 stroke-[3]" /> Audit Match
          </span>
        </div>
      </div>
    </div>
  );
}

/* Card 4 Visual: End-to-End AI Platform Engineering (Platform Pipeline & 3 Deployment Tiers) */
function PlatformIllustration() {
  return (
    <div className="relative w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#cffafe] via-[#e0f2fe] to-[#dbeafe] flex items-center justify-center p-3 select-none">
      {/* Decorative grid pattern */}
      <svg
        viewBox="0 0 240 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
      >
        <path
          d="M0 90H240M120 0V180"
          stroke="#0284c7"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Frosted Glass Container */}
      <div className="relative z-10 w-full max-w-[215px] rounded-[18px] bg-white/50 backdrop-blur-md border border-white/70 p-3">
        <p className="text-[10px] font-semibold tracking-wide text-neutral-800 text-center mb-2.5">
          Enterprise Cloud Pipeline
        </p>

        {/* 3 White Mini Cards */}
        <div className="grid grid-cols-3 gap-1.5">
          {/* Pill 1 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-sky-50 text-sky-600">
              <Database className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">Models</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">Custom</p>
            </div>
          </div>

          {/* Pill 2 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
              <Lock className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">VPC</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">Private</p>
            </div>
          </div>

          {/* Pill 3 */}
          <div className="flex flex-col items-center justify-between rounded-xl bg-white p-2 text-center min-h-[72px]">
            <div className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
              <Activity className="h-3 w-3" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-neutral-900 leading-tight">API</p>
              <p className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">32ms SLA</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PILLAR_ILLUSTRATIONS: Record<string, React.FC> = {
  "b2b-agents": AgentIllustration,
  "embedded-saas": SaasIllustration,
  "document-knowledge": KnowledgeIllustration,
  "platform-engineering": PlatformIllustration,
};

export default function Services() {
  const { deliver } = homeContent;

  return (
    <section
      id="solutions"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-[#FDFCFC] py-20 lg:py-28 text-black"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Header: Centered Eyebrow, Heading, and Description */}
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-14 sm:mb-16 lg:mb-20">
          <SectionEyebrow>{deliver.eyebrow}</SectionEyebrow>
          <h2
            id="services-heading"
            className="text-3xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
          >
            {deliver.headline}
          </h2>
          <p className="mt-4 sm:mt-5 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#4a5568] font-normal">
            {deliver.subheadline}
          </p>
        </div>

        {/* 2x2 Grid with Horizontal-Split Cards (Light Border, No Shadow) */}
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 list-none p-0 m-0">
          {deliver.pillars.map((pillar) => {
            const Illustration = PILLAR_ILLUSTRATIONS[pillar.id] || AgentIllustration;

            return (
              <li
                key={pillar.id}
                id={pillar.id}
                className="relative isolate flex flex-col sm:flex-row items-center gap-6 sm:gap-7 lg:gap-8 rounded-[28px] sm:rounded-[32px] bg-white border border-black/[0.07] p-5 sm:p-6 lg:p-7 shadow-none"
              >
                {/* Left Side: Soft Gradient Visual Container (Matching Reference) */}
                <div className="relative w-full sm:w-[220px] md:w-[240px] lg:w-[240px] xl:w-[260px] aspect-[4/3] sm:aspect-square flex-shrink-0 rounded-[20px] sm:rounded-[24px] overflow-hidden flex items-center justify-center select-none">
                  <Illustration />
                </div>

                {/* Right Side: Title & Description (Original Zinfell Content Preserved) */}
                <div className="flex-1 flex flex-col justify-center text-left py-1 sm:py-2">
                  <h3 className="text-xl sm:text-[22px] lg:text-[23px] font-normal tracking-tight text-[#171717] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[14.5px] lg:text-[15px] leading-[1.65] text-[#525252] font-normal">
                    {pillar.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
