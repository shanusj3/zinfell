import type { Metadata } from "next";
import Link from "next/link";
import { productsContent } from "@/data/siteContent";
import FinalCta from "@/app/components/FinalCta";
import SectionEyebrow from "@/app/components/SectionEyebrow";
import { CheckCircle2, BookOpen, Sparkles, Mic } from "lucide-react";

export const metadata: Metadata = {
  title: productsContent.metadata.title,
  description: productsContent.metadata.description,
};

export default function ProductsPage() {
  const { zeviodesk, platforms } = productsContent;

  const getPlatformIcon = (id: string) => {
    switch (id) {
      case "audiobook-studio":
        return <BookOpen className="w-5 h-5 text-indigo-600" />;
      case "virtual-try-on":
        return <Sparkles className="w-5 h-5 text-amber-600" />;
      case "speech-intelligence":
        return <Mic className="w-5 h-5 text-emerald-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-slate-600" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FDFCFC] text-black">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        aria-labelledby="products-hero-heading"
        className="relative isolate flex flex-col justify-center overflow-hidden bg-[#FDFCFC] text-black pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24"
      >
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionEyebrow align="start">
                {productsContent.hero.badge}
              </SectionEyebrow>
              <h1
                id="products-hero-heading"
                className="text-3xl font-normal leading-[1.18] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.75rem]"
              >
                {productsContent.hero.headline}
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-lg text-[14px] leading-[1.6] text-[#3d3d3d] sm:text-[14.5px] lg:text-[15.5px]">
                {productsContent.hero.subheadline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP OPERATIONS SAAS: ZEVIODESK */}
      <section id="zeviodesk" className="py-16 sm:py-20 lg:py-24 border-t border-black/5">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="rounded-3xl bg-[#F5F3F1] p-7 sm:p-10 lg:p-12 border border-black/5">
            <div className="max-w-3xl space-y-3">
              <SectionEyebrow align="start">
                {zeviodesk.badge}
              </SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-tight text-black">
                {zeviodesk.headline}
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-black/75 font-normal pt-2">
                {zeviodesk.description}
              </p>
            </div>

            {/* Highlights List */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              {zeviodesk.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white p-5 sm:p-6 border border-black/5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-[14px] leading-relaxed text-black/80 font-normal">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            {/* Featured Interactive Preview Box */}
            <div
              className="relative mt-8 overflow-hidden rounded-2xl sm:rounded-[24px] px-6 sm:px-10 py-10 sm:py-14 text-center flex flex-col items-center justify-center min-h-[300px] select-none"
              style={{
                background: "linear-gradient(to bottom, #13121e 0%, #a5bbfc 116.55%)",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none z-[1] opacity-60 mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  backgroundSize: "140px 140px",
                }}
              />
              <div className="relative z-10 flex flex-col items-center">
                <h3 className="text-xl sm:text-2xl font-normal text-white">
                  Experience ZevioDesk for Your Business
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-lg">
                  Deploy streamlined repair tracking, warranty management, and automated invoicing.
                </p>
                <div className="mt-6">
                  <a
                    href="https://zeviodesk.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-black shadow-md cursor-pointer"
                    style={{ color: "#000000" }}
                  >
                    <span>Launch ZevioDesk</span>
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12L12 4M12 4H6M12 4V10"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPECIALIZED AI PLATFORMS */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F5F3F1] border-y border-black/5">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="mb-12 max-w-2xl">
            <SectionEyebrow align="start">
              {platforms.eyebrow}
            </SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-black">
              Domain-focused generative platforms engineered for reliability and safety.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {platforms.items.map((platform) => (
              <div
                key={platform.id}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-black/5 flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3F1] text-xs font-mono font-bold text-black border border-black/5">
                      {platform.number}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3F1] border border-black/5">
                      {getPlatformIcon(platform.id)}
                    </div>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold block mb-2">
                    {platform.audience}
                  </span>

                  <h3 className="text-xl font-normal tracking-tight text-black">
                    {platform.name}
                  </h3>

                  <p className="mt-3 text-xs sm:text-[14px] leading-relaxed text-black/70 font-normal">
                    {platform.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-black underline underline-offset-4"
                  >
                    <span>Request Platform Access</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 8H13M13 8L9 4M13 8L9 12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNER WITH US CTA */}
      <FinalCta
        title={productsContent.partner.headline}
        description={productsContent.partner.copy}
        buttonText={productsContent.partner.cta.label}
        buttonHref={productsContent.partner.cta.href}
      />
    </div>
  );
}
