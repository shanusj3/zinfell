import Link from "next/link";
import { homeContent } from "@/data/siteContent";
import SectionEyebrow from "./SectionEyebrow";

export default function WhyZinfell() {
  const { products } = homeContent;

  /* Custom bespoke filled vector icons matching the reference aesthetic */
  const getPlatformIcon = (id: string) => {
    switch (id) {
      case "audiobook-studio":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              d="M3 6.5C3 5.11929 4.11929 4 5.5 4H10C11.1046 4 12 4.89543 12 6V19.5C12 18.3954 11.1046 17.5 10 17.5H5.5C4.11929 17.5 3 18.6193 3 20V6.5Z"
              fill="#5B67DE"
              fillOpacity="0.9"
            />
            <path
              d="M21 6.5C21 5.11929 19.8807 4 18.5 4H14C12.8954 4 12 4.89543 12 6V19.5C12 18.3954 12.8954 17.5 14 17.5H18.5C19.8807 17.5 21 18.6193 21 20V6.5Z"
              fill="#5B67DE"
              fillOpacity="0.68"
            />
            <path d="M12 7.5V16" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
            <path d="M8 9V14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9" />
            <path d="M16 9V14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9" />
          </svg>
        );
      case "virtual-try-on":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              d="M12 3C10.8954 3 10 3.89543 10 5C10 5.74 10.4 6.38 11 6.72V8H6.5C5.11929 8 4 9.11929 4 10.5V11C4 11.5523 4.44772 12 5 12H19C19.5523 12 20 11.5523 20 11V10.5C20 9.11929 18.8807 8 17.5 8H13V6.72C13.6 6.38 14 5.74 14 5C14 3.89543 13.1046 3 12 3Z"
              fill="#5B67DE"
              fillOpacity="0.9"
            />
            <path
              d="M7 13.5L5.5 20.2C5.35 20.85 5.85 21.5 6.5 21.5H17.5C18.15 21.5 18.65 20.85 18.5 20.2L17 13.5H7Z"
              fill="#5B67DE"
              fillOpacity="0.65"
            />
            <path
              d="M12 14.5C12 16.2 11 17.5 9 17.5C11 17.5 12 18.8 12 20.5C12 18.8 13 17.5 15 17.5C13 17.5 12 16.2 12 14.5Z"
              fill="white"
            />
          </svg>
        );
      case "domain-voice":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              d="M4 6C4 4.34315 5.34315 3 7 3H17C18.6569 3 20 4.34315 20 6V14C20 15.6569 18.6569 17 17 17H11.5L7 21V17H7C5.34315 17 4 15.6569 4 14V6Z"
              fill="#5B67DE"
              fillOpacity="0.88"
            />
            <rect x="7.5" y="8.5" width="1.75" height="4" rx="0.875" fill="white" />
            <rect x="10.25" y="6.5" width="1.75" height="7" rx="0.875" fill="white" />
            <rect x="13" y="7.5" width="1.75" height="5" rx="0.875" fill="white" />
            <rect x="15.75" y="8.5" width="1.75" height="3" rx="0.875" fill="white" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#5B67DE" fillOpacity="0.88" />
            <path d="M2 12L12 17L22 12" stroke="#5B67DE" strokeWidth="2" strokeLinecap="round" />
            <path d="M2 17L12 22L22 17" stroke="#5B67DE" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.68" />
          </svg>
        );
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-platforms-heading"
      className="relative isolate overflow-hidden bg-[#FDFCFC] py-20 lg:py-28 text-black"
    >
      {/* Background subtle grid */}
      <div className="bg-tech-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_15%,black_20%,transparent_100%)] opacity-20" />

      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Header: Centered Badge, Heading, and Description */}
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14">
          <SectionEyebrow>{products.badge}</SectionEyebrow>
          <h2
            id="products-platforms-heading"
            className="text-3xl font-normal leading-[1.2] tracking-tight text-black sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
          >
            {products.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-slate-600 font-normal">
            {products.subheadline}
          </p>
        </div>

        {/* Featured Card: ZevioDesk with Glowing Gradient & Sacred Geometry Dome */}
        <div
          className="relative mt-12 sm:mt-14 overflow-hidden rounded-2xl sm:rounded-[28px] px-6 sm:px-10 py-12 sm:py-16 border-0 shadow-none text-center flex flex-col items-center justify-center min-h-[380px] sm:min-h-[420px] select-none"
          style={{
            background: "linear-gradient(to bottom, #13121e 0%, #a5bbfc 116.55%)",
          }}
        >
          {/* Tactile film grain overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-[1] opacity-60 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundSize: "140px 140px",
            }}
          />

          {/* Top Content: Badge, Title, Description */}
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <SectionEyebrow variant="dark">
              FLAGSHIP PRODUCT BY ZINFELL
            </SectionEyebrow>
            <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-normal tracking-tight text-white leading-snug">
              ZevioDesk — Smart Operations &amp; Billing Platform for Service Centers
            </h3>
            <p className="mt-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-white/80 font-normal">
              {products.items[0].description}
            </p>
          </div>

          {/* Bottom Area: CTA Button */}
          <div className="relative z-10 mt-8 sm:mt-10 flex flex-col items-center justify-center w-full">
            <a
              href="https://zeviodesk.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#181C26]/90 px-8 py-3 text-sm font-medium text-white border border-white/20 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.35)] cursor-pointer"
              style={{ color: "#ffffff" }}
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

        {/* 3 Specialized Generative AI Platform Cards (Clean, modern reference style) */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {products.items.slice(1).map((item) => (
            <div
              key={item.id}
              className="rounded-[22px] sm:rounded-[24px] bg-white p-6 sm:p-7 lg:p-8 flex flex-col border border-black/[0.08] shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] text-left"
            >
              {/* Top Standalone Soft Indigo/Blue Icon */}
              <div className="mb-5 flex items-center">
                {getPlatformIcon(item.id)}
              </div>

              {/* Title */}
              <h3 className="text-[18px] sm:text-[19px] lg:text-[20px] font-semibold text-[#111827] tracking-tight leading-snug">
                {item.name}
              </h3>

              {/* Subtitle / Category Tag directly below Title */}
              <p className="mt-1 text-[13.5px] sm:text-[14px] text-[#6B7280] font-normal">
                {item.tag}
              </p>

              {/* Description Body */}
              <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#4B5563] font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA to /products */}
        <div className="mt-10 flex justify-center">
          <Link
            href={products.cta.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-medium text-black shadow-xs transition-colors hover:bg-slate-50"
          >
            <span>{products.cta.label}</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
    </section>
  );
}
