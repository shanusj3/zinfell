"use client";

import React from "react";

export type SphereType = "green" | "blue" | "magenta" | "orange" | "teal" | "violet";

interface V4SphereProps {
  type: SphereType;
  className?: string;
}

// Minimal, clean sacred geometry petal motif (uncluttered, subtle lines)
function MinimalSphereGeometry() {
  const r = 58;
  const angles = [0, 60, 120, 180, 240, 300];

  return (
    <g stroke="#FFFFFF" strokeWidth="0.85" strokeOpacity="0.22" fill="none">
      {/* 6 gentle intersecting circular arcs meeting at the center (130, 130) */}
      {angles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 130 + r * Math.cos(rad);
        const cy = 130 + r * Math.sin(rad);
        return (
          <circle
            key={`petal-${deg}`}
            cx={Number(cx.toFixed(1))}
            cy={Number(cy.toFixed(1))}
            r={r}
          />
        );
      })}

      {/* A single clean central framing ring */}
      <circle cx="130" cy="130" r={r} strokeOpacity="0.16" />
    </g>
  );
}

export default function V4Sphere({ type, className = "" }: V4SphereProps) {
  switch (type) {
    case "blue":
      // Soft, subdued Royal & Indigo Blue Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereBlue"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#A8C4FA" />
              <stop offset="28%" stopColor="#668FF4" />
              <stop offset="65%" stopColor="#375CD9" />
              <stop offset="88%" stopColor="#203994" />
              <stop offset="100%" stopColor="#142360" />
            </radialGradient>

            <radialGradient id="softSheenBlue" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Grainy Noise Filter */}
            <filter id="grain-blue" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipBlue">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipBlue)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereBlue)" />
            {/* Grain Texture Overlay */}
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-blue)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenBlue)" />
          </g>
        </svg>
      );

    case "green":
      // Soft, subdued Emerald & Mint Green Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereGreen"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#B3EBB6" />
              <stop offset="28%" stopColor="#71D57A" />
              <stop offset="65%" stopColor="#319E3E" />
              <stop offset="88%" stopColor="#1C6C26" />
              <stop offset="100%" stopColor="#104719" />
            </radialGradient>

            <radialGradient id="softSheenGreen" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Grainy Noise Filter */}
            <filter id="grain-green" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipGreen">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipGreen)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereGreen)" />
            {/* Grain Texture Overlay */}
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-green)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenGreen)" />
          </g>
        </svg>
      );

    case "magenta":
      // Soft, subdued Orchid & Berry Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereMagenta"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#F7AFD8" />
              <stop offset="28%" stopColor="#E254A5" />
              <stop offset="65%" stopColor="#B31F75" />
              <stop offset="88%" stopColor="#7B104F" />
              <stop offset="100%" stopColor="#4A0830" />
            </radialGradient>

            <radialGradient id="softSheenMagenta" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Grainy Noise Filter */}
            <filter id="grain-magenta" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipMagenta">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipMagenta)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereMagenta)" />
            {/* Grain Texture Overlay */}
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-magenta)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenMagenta)" />
          </g>
        </svg>
      );

    case "teal":
      // Soft, subdued Emerald-Teal Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereTeal"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="28%" stopColor="#2DD4BF" />
              <stop offset="65%" stopColor="#0D9488" />
              <stop offset="88%" stopColor="#115E59" />
              <stop offset="100%" stopColor="#134E4A" />
            </radialGradient>

            <radialGradient id="softSheenTeal" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            <filter id="grain-teal" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipTeal">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipTeal)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereTeal)" />
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-teal)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenTeal)" />
          </g>
        </svg>
      );

    case "violet":
      // Soft, subdued Royal Violet & Lavender Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereViolet"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="28%" stopColor="#A78BFA" />
              <stop offset="65%" stopColor="#7C3AED" />
              <stop offset="88%" stopColor="#5B21B6" />
              <stop offset="100%" stopColor="#3B0764" />
            </radialGradient>

            <radialGradient id="softSheenViolet" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            <filter id="grain-violet" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipViolet">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipViolet)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereViolet)" />
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-violet)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenViolet)" />
          </g>
        </svg>
      );

    case "orange":
    default:
      // Soft, subdued Warm Amber & Apricot Sphere with Grain Texture
      return (
        <svg
          viewBox="0 0 260 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`select-none pointer-events-none ${className}`}
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="matteSphereOrange"
              cx="50%"
              cy="24%"
              r="78%"
              fx="50%"
              fy="18%"
            >
              <stop offset="0%" stopColor="#FFC894" />
              <stop offset="28%" stopColor="#F9893B" />
              <stop offset="65%" stopColor="#D45312" />
              <stop offset="88%" stopColor="#963307" />
              <stop offset="100%" stopColor="#5A1D03" />
            </radialGradient>

            <radialGradient id="softSheenOrange" cx="50%" cy="18%" r="40%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Grainy Noise Filter */}
            <filter id="grain-orange" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>

            <clipPath id="clipOrange">
              <circle cx="130" cy="130" r="118" />
            </clipPath>
          </defs>

          <g clipPath="url(#clipOrange)">
            <circle cx="130" cy="130" r="118" fill="url(#matteSphereOrange)" />
            {/* Grain Texture Overlay */}
            <rect
              x="12"
              y="12"
              width="236"
              height="236"
              filter="url(#grain-orange)"
              opacity="0.36"
              style={{ mixBlendMode: "overlay" }}
            />
            <MinimalSphereGeometry />
            <circle cx="130" cy="130" r="118" fill="url(#softSheenOrange)" />
          </g>
        </svg>
      );
  }
}
