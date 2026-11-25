import Link from "next/link";
import Image from "next/image";
import SectionEyebrow from "./SectionEyebrow";

/* Pre-computed concentric wavy contour rings matching Final CTA section aesthetic */
const CTA_WAVY_RINGS_SQUARE: string[] = (() => {
  const cx = 150;
  const cy = 150;
  const radii = [56, 110, 172, 242, 320];

  return radii.map((r) => {
    const points: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * 2 * Math.PI;
      // 4-corner rounded squircle modulation
      const corner = 1 + 0.08 * Math.cos(4 * angle);
      // High-frequency acoustic ripple wave (32 oscillations)
      const wave = Math.sin(32 * angle) * (1.5 + (r / 180) * 1.8);
      const radius = r * corner + wave;
      const x = (cx + radius * Math.cos(angle)).toFixed(1);
      const y = (cy + radius * Math.sin(angle)).toFixed(1);
      points.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
    }
    points.push("Z");
    return points.join(" ");
  });
})();

/* CTA section signature topographic line shapes with coordinate crosshair axes */
function CtaTopographicCardLines() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Subtle coordinate crosshair axes */}
        <g stroke="white" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4">
          <line x1="150" y1="0" x2="150" y2="300" />
          <line x1="0" y1="150" x2="300" y2="150" />
          <line x1="0" y1="0" x2="300" y2="300" strokeOpacity="0.1" />
          <line x1="0" y1="300" x2="300" y2="0" strokeOpacity="0.1" />
        </g>

        {/* Concentric Wavy Ripple Shapes matching CTA section */}
        <g fill="none" stroke="white" strokeWidth="1.15">
          {CTA_WAVY_RINGS_SQUARE.map((d, idx) => (
            <path
              key={idx}
              d={d}
              strokeOpacity={0.24 + (idx % 2 === 0 ? 0.1 : 0.04)}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

const CAPABILITY_CARDS = [
  {
    id: "stack-integration",
    title: "Tailored to Your Stack",
    description: "Seamless Integration With Your Existing Tools & Data",
    gradient: "linear-gradient(135deg, #d8b4fe 0%, #f472b6 48%, #c084fc 100%)",
    icon: (
      /* Bespoke Isometric Modular Stack / Data Pipeline Layers */
      <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Top Floating Modular Plate */}
        <path d="M22 5L36 12.5L22 20L8 12.5L22 5Z" fill="white" />
        <path d="M22 7.8L32.2 12.5L22 17.2L11.8 12.5L22 7.8Z" fill="white" fillOpacity="0.3" />
        
        {/* Middle Tier Plate */}
        <path d="M8 17.5L22 25L36 17.5L34 20L22 27L10 20L8 17.5Z" fill="white" fillOpacity="0.88" />
        <path d="M8 20L22 27.5L36 20" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Lower Tier Plate */}
        <path d="M8 26L22 33.5L36 26" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Foundation Base Plate */}
        <path d="M8 32L22 39.5L36 32" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "multilingual-ai",
    title: "50+ Languages",
    description: "Natural Multilingual Text, Voice & Reasoning",
    gradient: "linear-gradient(135deg, #a3e635 0%, #4ade80 45%, #38bdf8 100%)",
    icon: (
      /* Bespoke Multilingual Dialogue & Global Speech Sphere */
      <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Global Globe Outer Ring */}
        <circle cx="22" cy="22" r="16" stroke="white" strokeWidth="2.5" />
        {/* Equator & Longitude Arcs */}
        <ellipse cx="22" cy="22" rx="7.5" ry="16" stroke="white" strokeWidth="2" strokeOpacity="0.75" />
        <line x1="6" y1="22" x2="38" y2="22" stroke="white" strokeWidth="2" strokeOpacity="0.75" />
        
        {/* Speech Dialogue Bubble Overlay in Center */}
        <path
          d="M17 14H27C28.6569 14 30 15.3431 30 17V23C30 24.6569 28.6569 26 27 26H24L21 29V26H17C15.3431 26 14 24.6569 14 23V17C14 15.3431 15.3431 14 17 14Z"
          fill="white"
        />
        {/* Translation glyph dots */}
        <circle cx="18.5" cy="20" r="1.25" fill="#4ade80" />
        <circle cx="22" cy="20" r="1.25" fill="#4ade80" />
        <circle cx="25.5" cy="20" r="1.25" fill="#4ade80" />
      </svg>
    ),
  },
  {
    id: "data-privacy",
    title: "Enterprise Data Privacy",
    description: "Zero-Retention APIs & Private Deployment Options",
    gradient: "linear-gradient(135deg, #fb923c 0%, #f97316 48%, #fb7185 100%)",
    icon: (
      /* Bespoke Protective Security Shield with Vault Lock Core */
      <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Outer Armor Shield Contour */}
        <path
          d="M22 6L35 11.5V21.5C35 29.5 29.5 36.5 22 39C14.5 36.5 9 29.5 9 21.5V11.5L22 6Z"
          fill="white"
          fillOpacity="0.28"
          stroke="white"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Solid Inner Security Vault Lock */}
        <rect x="16.5" y="19" width="11" height="9" rx="2.5" fill="white" />
        <path
          d="M18.5 19V15.5C18.5 13.567 20.067 12 22 12C23.933 12 25.5 13.567 25.5 15.5V19"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Keyhole slot */}
        <circle cx="22" cy="23" r="1.2" fill="#f97316" />
        <path d="M22 24.2V26" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "code-ownership",
    title: "Full Code Ownership",
    description: "Custom-Engineered Systems With Zero Lock-In",
    gradient: "linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #c084fc 100%)",
    icon: (
      /* Bespoke Sovereign Code Brackets & Anchor Key */
      <svg viewBox="0 0 44 44" fill="none" className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Left Code Bracket */}
        <path
          d="M14 13L6 22L14 31"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right Code Bracket */}
        <path
          d="M30 13L38 22L30 31"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Central Sovereign Key / Forward Slash Blade */}
        <path
          d="M25 11L19 33"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Verified Ownership Ring in Center */}
        <circle cx="22" cy="22" r="3.5" fill="white" />
      </svg>
    ),
  },
];

export default function SocialProof() {
  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-heading"
      className="w-full bg-[#FDFCFC]"
    >
      {/* 1. Main visual block with clean white background & Centered Alignment */}
      <div className="relative isolate w-full overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 text-black">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
          {/* Centered Heading and Description (Matching Hero Section Alignment) */}
          <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-14 sm:mb-16 lg:mb-20">
            <SectionEyebrow>Core Capabilities & Trust</SectionEyebrow>
            <h2
              id="social-proof-heading"
              className="max-w-3xl text-2xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
              style={{ color: "#1f1f1f" }}
            >
              Built on trust, precision and ownership.
            </h2>
            <p
              id="social-proof-description"
              className="mt-5 max-w-2xl text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#3d3d3d] font-normal"
              style={{ color: "#3d3d3d" }}
            >
              Every system we engineer fits your existing stack, speaks your customers&apos; languages, protects your data, and remains fully yours.
            </p>
          </div>

          {/* 4 Cards with Balanced Pastel Tones, 7-Circle Seed of Life, and Original Zinfell Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {CAPABILITY_CARDS.map((card) => (
              <div key={card.id} className="flex flex-col">
                {/* Top Rounded Visual Box with 7-Circle Seed of Life & Glowing White Icon */}
                <div
                  className="relative w-full aspect-square rounded-2xl sm:rounded-[26px] overflow-hidden flex items-center justify-center bg-white shadow-[0_6px_25px_-10px_rgba(0,0,0,0.08)] border border-black/[0.06]"
                >
                  {/* Background Gradient with Reduced Opacity */}
                  <div
                    className="absolute inset-0 opacity-[0.62]"
                    style={{ background: card.gradient }}
                  />

                  {/* Tactile film grain texture overlay with larger grain size */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-70 mix-blend-overlay z-[1]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.58' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                      backgroundSize: "160px 160px",
                    }}
                  />

                  {/* CTA section signature wavy contour lines & coordinate crosshairs */}
                  <CtaTopographicCardLines />

                  {/* Center Floating White Icon */}
                  <div className="relative z-10 flex items-center justify-center">
                    {card.icon}
                  </div>
                </div>

                {/* Bottom Content: Original Zinfell Content Preserved */}
                <div className="mt-5 text-left">
                  <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#18181b] tracking-tight leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#52525b] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Clients Strip */}
      <div className="w-full bg-[#FDFCFC] pt-6 pb-12 sm:pt-8 sm:pb-14 text-black">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16 mb-4 sm:mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4">
            <h3
              id="trusted-clients-heading"
              className="text-xs sm:text-[13px] font-normal tracking-tight text-black/75"
            >
              Trusted by growing businesses and service teams
            </h3>
            <Link
              href="#workflows"
              className="w-fit inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-3.5 sm:px-4 py-1 sm:py-1.5 text-xs font-normal text-black shadow-2xs hover:border-black/30 transition-colors"
              style={{ color: "#000000" }}
            >
              <span style={{ color: "#000000", WebkitTextFillColor: "#000000" }}>See Live Workflows</span>
            </Link>
          </div>
        </div>

        {/* Framed Section */}
        <div className="relative w-full border-y border-black/10">
          <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
            <div className="relative border-x border-black/10 py-10 sm:py-12 lg:py-14">
              <span className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-black pointer-events-none select-none" aria-hidden="true" />
              <span className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-black pointer-events-none select-none" aria-hidden="true" />
              <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-black pointer-events-none select-none" aria-hidden="true" />
              <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 rounded-full bg-black pointer-events-none select-none" aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14 lg:gap-20 xl:gap-24 px-6">
                {/* 1. Al Zahraa Boutique */}
                <a
                  href="https://alzahraaboutique.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center cursor-pointer opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  aria-label="Visit Al Zahraa Boutique website"
                >
                  <Image
                    src="/client-al-zahraa.png"
                    alt="Al Zahraa Boutique"
                    width={1024}
                    height={341}
                    className="max-h-12 sm:max-h-14 lg:max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>

                {/* 2. Profile Corporation */}
                <a
                  href="https://www.profilecorporation.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center cursor-pointer opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  aria-label="Visit Profile Corporation website"
                >
                  <Image
                    src="/client-profile-corporation.png"
                    alt="Profile Corporation Wholesale LLC"
                    width={976}
                    height={451}
                    className="max-h-10 sm:max-h-12 lg:max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>

                {/* 3. ZevioDesk */}
                <a
                  href="https://zeviodesk.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center cursor-pointer opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  aria-label="Visit ZevioDesk website"
                >
                  <Image
                    src="/client-zeviodesk.png"
                    alt="ZevioDesk"
                    width={1024}
                    height={341}
                    className="max-h-8 sm:max-h-9 lg:max-h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>

                {/* 4. Beyond Dreams */}
                <a
                  href="https://www.instagram.com/beyondreamstalentconnectpvt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center cursor-pointer opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  aria-label="Visit Beyond Dreams Talent Connect Instagram"
                >
                  <Image
                    src="/client-beyond-dreams.png"
                    alt="Beyond Dreams Talent Connect Pvt Ltd"
                    width={1024}
                    height={776}
                    className="max-h-14 sm:max-h-16 lg:max-h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
