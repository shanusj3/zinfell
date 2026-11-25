"use client";

export default function AiAgentHologram({ className = "w-full h-full" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Dynamic CSS Keyframe Animations for Living Hologram */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes agentFloating {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes orbRadiance {
          0%, 100% {
            transform: scale(0.97);
            opacity: 0.55;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.95;
          }
        }

        @keyframes beamBreathing {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.9;
          }
        }

        @keyframes micVoiceActive {
          0%, 100% {
            transform: scale(1);
            opacity: 0.75;
          }
          50% {
            transform: scale(1.4);
            opacity: 1;
          }
        }

        @keyframes cyanLedGlow {
          0%, 100% {
            opacity: 0.75;
            filter: drop-shadow(0 0 3px #00f0ff);
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 10px #00f0ff);
          }
        }

        @keyframes particleDrift {
          0%, 100% {
            transform: translateY(0px) scale(0.9);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-6px) scale(1.15);
            opacity: 1;
          }
        }

        .anim-floating {
          animation: agentFloating 4.5s ease-in-out infinite;
          transform-origin: center;
        }

        .anim-orb-radiance {
          animation: orbRadiance 3s ease-in-out infinite;
          transform-origin: 220px 195px;
        }

        .anim-beam {
          animation: beamBreathing 3s ease-in-out infinite;
        }

        .anim-mic-voice {
          animation: micVoiceActive 1.6s ease-in-out infinite;
          transform-origin: 226px 252px;
        }

        .anim-cyan-led {
          animation: cyanLedGlow 2.5s ease-in-out infinite;
        }

        .anim-particle-1 {
          animation: particleDrift 3.2s ease-in-out infinite;
        }
        .anim-particle-2 {
          animation: particleDrift 4.1s ease-in-out 0.8s infinite;
        }
        .anim-particle-3 {
          animation: particleDrift 3.6s ease-in-out 1.5s infinite;
        }
      `}} />

      {/* Soft ambient atmospheric glow behind the graphic */}
      <div className="absolute inset-0 bg-radial from-violet-500/18 via-sky-500/10 to-transparent blur-3xl pointer-events-none" />

      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[520px] max-h-[520px] overflow-visible"
        aria-label="Animated Autonomous AI Agent Hologram with Headset"
        role="img"
      >
        <defs>
          {/* Hologram Light Cone Vertical Gradient */}
          <linearGradient id="holoBeamGrad" x1="220" y1="360" x2="220" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#818cf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>

          {/* Pedestal Top Disc Radial Gradient */}
          <radialGradient id="pedestalDiscGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#c4b5fd" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#6366f1" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.1" />
          </radialGradient>

          {/* Stepped Pedestal Base Gradient */}
          <linearGradient id="pedestalRimGrad" x1="120" y1="330" x2="320" y2="355" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.4" />
          </linearGradient>

          {/* ======================================================== */}
          {/* ASK ZINFELL AI SIGNATURE IRIDESCENT ORB SYSTEM            */}
          {/* ======================================================== */}
          {/* Base Iridescent Multi-Stop Core Gradient */}
          <radialGradient id="zinfellOrbCore" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#EDE9FE" />
            <stop offset="22%" stopColor="#C4B5FD" />
            <stop offset="48%" stopColor="#818CF8" />
            <stop offset="72%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#4338CA" />
          </radialGradient>

          {/* Cyan / Azure Accent Radial */}
          <radialGradient id="zinfellOrbCyan" cx="80%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#06B6D4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </radialGradient>

          {/* Warm Pink / Rose Accent Radial */}
          <radialGradient id="zinfellOrbWarm" cx="20%" cy="80%" r="50%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.8" />
            <stop offset="55%" stopColor="#FB7185" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
          </radialGradient>

          {/* Specular 3D Glass Light Gleam */}
          <radialGradient id="zinfellOrbGlare" cx="32%" cy="26%" r="48%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Outer Ambient Luminescence Halo */}
          <radialGradient id="zinfellOrbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(196, 181, 253, 0.75)" />
            <stop offset="45%" stopColor="rgba(56, 189, 248, 0.45)" />
            <stop offset="75%" stopColor="rgba(244, 114, 182, 0.25)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Tactile Fine Stipple Velvet Grain Filter */}
          <filter id="zinfellOrbNoise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="3" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" result="desat" />
            <feBlend mode="overlay" in="SourceGraphic" in2="desat" />
          </filter>

          {/* Orb Clip Path */}
          <clipPath id="orbSphereClip">
            <circle cx="220" cy="195" r="75" />
          </clipPath>

          {/* Headband Metallic Gradient */}
          <linearGradient id="headbandGrad" x1="120" y1="80" x2="320" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="20%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="80%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Headset Earcup Metallic Gradient */}
          <linearGradient id="earcupMetalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Cyan Glow Filter */}
          <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Orb Radiance Ambient Halo Filter */}
          <filter id="orbHaloFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="15" result="blur" />
          </filter>
        </defs>

        {/* ======================================================== */}
        {/* 1. HOLOGRAPHIC PEDESTAL / BASE PLATFORM (STATIC STAGE)    */}
        {/* ======================================================== */}
        <g id="pedestal-group">
          {/* Outermost Orbit Grid Ring */}
          <ellipse
            cx="220"
            cy="360"
            rx="160"
            ry="45"
            stroke="#818cf8"
            strokeWidth="1.25"
            strokeOpacity="0.35"
            strokeDasharray="4 6"
          />

          {/* Outer Pedestal Stage */}
          <ellipse
            cx="220"
            cy="355"
            rx="135"
            ry="36"
            fill="#090d24"
            fillOpacity="0.8"
            stroke="url(#pedestalRimGrad)"
            strokeWidth="1.5"
          />

          {/* Middle Elevated Tier */}
          <ellipse
            cx="220"
            cy="348"
            rx="105"
            ry="28"
            fill="#0f1638"
            fillOpacity="0.9"
            stroke="#c4b5fd"
            strokeWidth="1.5"
            strokeOpacity="0.75"
          />

          {/* Inner Glowing Projection Core Disc */}
          <ellipse
            cx="220"
            cy="343"
            rx="70"
            ry="18"
            fill="url(#pedestalDiscGrad)"
            filter="url(#cyanGlow)"
          />

          {/* Center Intense Light Spot */}
          <ellipse cx="220" cy="342" rx="32" ry="8" fill="#ffffff" fillOpacity="0.95" />

          {/* Floating Base Nodes / Coordinate Dots */}
          <circle cx="85" cy="358" r="2.5" fill="#38bdf8" />
          <circle cx="355" cy="358" r="2.5" fill="#c4b5fd" />
          <circle cx="150" cy="378" r="2" fill="#818cf8" />
          <circle cx="290" cy="378" r="2" fill="#38bdf8" />
        </g>

        {/* ======================================================== */}
        {/* 2. VERTICAL HOLOGRAPHIC PROJECTION BEAM (ANIMATED PULSE)  */}
        {/* ======================================================== */}
        <g id="holo-beam" className="anim-beam">
          <path
            d="M 155 342 L 140 200 L 300 200 L 285 342 Z"
            fill="url(#holoBeamGrad)"
            style={{ mixBlendMode: "screen" }}
          />
          <line x1="185" y1="342" x2="175" y2="210" stroke="#c4b5fd" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 3" />
          <line x1="220" y1="340" x2="220" y2="195" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="255" y1="342" x2="265" y2="210" stroke="#f472b6" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
        </g>

        {/* ======================================================== */}
        {/* 3. FLOATING ANIMATED AGENT (ORB + SNUG HEADSET)           */}
        {/* ======================================================== */}
        <g id="floating-agent" className="anim-floating">
          
          {/* A. SIGNATURE ASK ZINFELL AI IRIDESCENT ORB */}
          <g id="zinfell-signature-orb">
            {/* Pulsing Iridescent Ambient Halo */}
            <circle
              cx="220"
              cy="195"
              r="92"
              fill="url(#zinfellOrbHalo)"
              className="anim-orb-radiance"
              filter="url(#orbHaloFilter)"
            />

            {/* Clipped Sphere Body */}
            <g clipPath="url(#orbSphereClip)">
              {/* Layer 1: Core Base Iridescent Multi-Stop Gradient */}
              <circle
                cx="220"
                cy="195"
                r="75"
                fill="url(#zinfellOrbCore)"
              />

              {/* Layer 2: Secondary Cyan / Azure Glow */}
              <circle
                cx="220"
                cy="195"
                r="75"
                fill="url(#zinfellOrbCyan)"
              />

              {/* Layer 3: Warm Rose / Pink Accent Glow */}
              <circle
                cx="220"
                cy="195"
                r="75"
                fill="url(#zinfellOrbWarm)"
              />

              {/* Layer 4: Tactile Fine Stipple Grain Texture */}
              <rect
                x="145"
                y="120"
                width="150"
                height="150"
                fill="#ffffff"
                filter="url(#zinfellOrbNoise)"
                style={{ mixBlendMode: "overlay", opacity: 0.45 }}
              />

              {/* Layer 5: Specular 3D Glass Light Gleam */}
              <circle
                cx="220"
                cy="195"
                r="75"
                fill="url(#zinfellOrbGlare)"
                style={{ mixBlendMode: "screen" }}
              />
            </g>

            {/* Glowing Luminous Outer Rim Accent */}
            <circle
              cx="220"
              cy="195"
              r="75"
              stroke="#C4B5FD"
              strokeWidth="1.25"
              strokeOpacity="0.7"
              filter="url(#cyanGlow)"
              fill="none"
            />
          </g>

          {/* B. SNUG FITTING OVER-EAR HEADSET (LEFT & RIGHT SNUG TO CIRCLE) */}
          <g id="headset-group">
            {/* Headband Outer Shadow/Backing */}
            <path
              d="M 132 195 C 132 95, 155 60, 220 60 C 285 60, 308 95, 308 195"
              stroke="#0a121e"
              strokeWidth="18"
              strokeLinecap="round"
              fill="none"
            />

            {/* Headband Main Metallic Body */}
            <path
              d="M 132 195 C 132 95, 155 60, 220 60 C 285 60, 308 95, 308 195"
              stroke="url(#headbandGrad)"
              strokeWidth="13"
              strokeLinecap="round"
              fill="none"
            />

            {/* Inner Comfort Cushion */}
            <path
              d="M 152 165 C 152 100, 172 74, 220 74 C 268 74, 288 100, 288 165"
              stroke="#0f172a"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />

            {/* Headband Top Cyan LED Accent Strip (Animated Glow) */}
            <path
              d="M 168 90 C 182 74, 200 68, 220 68 C 240 68, 258 74, 272 90"
              stroke="#00f0ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              className="anim-cyan-led"
              filter="url(#cyanGlow)"
            />

            {/* --- LEFT EARCUP (MOVED SNUGLY TO TOUCH CIRCLE AT X=145) --- */}
            {/* Sphere left edge is at x=145. Cushion x=18..30. With translate(117,155), cushion touches x=145! */}
            <g id="left-earcup" transform="translate(117, 155) rotate(4 12 40)">
              {/* Inner Cushion Snug Touching Circle */}
              <rect x="18" y="4" width="12" height="72" rx="6" fill="#090d16" stroke="#000" strokeWidth="1" />
              {/* Main Outer Acoustic Housing */}
              <rect
                x="0"
                y="0"
                width="22"
                height="80"
                rx="11"
                fill="url(#earcupMetalGrad)"
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Center Metallic Pivot Dial */}
              <circle cx="11" cy="40" r="7.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <circle cx="11" cy="40" r="3.5" fill="#0f172a" />
              {/* Glowing Cyan LED Ring */}
              <circle cx="11" cy="40" r="5.5" fill="none" stroke="#00f0ff" strokeWidth="1.5" className="anim-cyan-led" filter="url(#cyanGlow)" />
            </g>

            {/* --- RIGHT EARCUP (SNUG TOUCHING CIRCLE AT X=295) --- */}
            {/* Sphere right edge is at x=295. Cushion x=-6..6. With translate(297,155), cushion touches x=295! */}
            <g id="right-earcup" transform="translate(297, 155) rotate(-4 11 40)">
              {/* Inner Cushion Snug Touching Circle */}
              <rect x="-6" y="4" width="12" height="72" rx="6" fill="#090d16" stroke="#000" strokeWidth="1" />
              {/* Main Outer Acoustic Housing */}
              <rect
                x="0"
                y="0"
                width="22"
                height="80"
                rx="11"
                fill="url(#earcupMetalGrad)"
                stroke="#475569"
                strokeWidth="1.5"
              />
              {/* Center Metallic Pivot Dial */}
              <circle cx="11" cy="40" r="7.5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <circle cx="11" cy="40" r="3.5" fill="#0f172a" />
              {/* Glowing Cyan LED Ring */}
              <circle cx="11" cy="40" r="5.5" fill="none" stroke="#00f0ff" strokeWidth="1.5" className="anim-cyan-led" filter="url(#cyanGlow)" />
            </g>

            {/* --- MICROPHONE BOOM & ANIMATED VOICE CAPSULE --- */}
            <g id="microphone-boom">
              <circle cx="314" cy="204" r="5" fill="#334155" stroke="#64748b" strokeWidth="1" />
              <path
                d="M 312 205 C 312 245, 278 261, 232 255"
                stroke="#1e293b"
                strokeWidth="5.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 312 205 C 312 245, 278 261, 232 255"
                stroke="#475569"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Microphone Tip Capsule */}
              <g id="mic-tip" transform="translate(212, 245) rotate(6)">
                <rect x="0" y="0" width="22" height="12" rx="5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
                <line x1="6" y1="3" x2="6" y2="9" stroke="#334155" strokeWidth="1" />
                <line x1="9" y1="3" x2="9" y2="9" stroke="#334155" strokeWidth="1" />
                {/* Active Cyan Voice LED Indicator (Pulsing Rhythmical Animation) */}
                <circle cx="16" cy="6" r="2.2" fill="#00f0ff" className="anim-mic-voice" filter="url(#cyanGlow)" />
              </g>
            </g>
          </g>

        </g>

        {/* ======================================================== */}
        {/* 4. ANIMATED HOLOGRAPHIC DATA SPARKS / PARTICLES          */}
        {/* ======================================================== */}
        <g id="holo-particles">
          <circle cx="115" cy="130" r="1.5" fill="#ffffff" className="anim-particle-1" />
          <circle cx="325" cy="120" r="2" fill="#38bdf8" className="anim-particle-2" />
          <circle cx="95" cy="235" r="1.5" fill="#00f0ff" className="anim-particle-3" />
          <circle cx="340" cy="245" r="1.5" fill="#ffffff" className="anim-particle-1" />
          <circle cx="160" cy="290" r="2" fill="#38bdf8" className="anim-particle-2" />
          <circle cx="280" cy="295" r="1.5" fill="#00f0ff" className="anim-particle-3" />
        </g>
      </svg>
    </div>
  );
}
