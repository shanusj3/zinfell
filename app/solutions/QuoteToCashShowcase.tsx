"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type TabId = "quoting" | "order-entry" | "copilot";

function VerifiedTickBadge({ className = "w-4.5 h-4.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.454-1.52.196-3.19-.856-4.24-1.05-1.05-2.72-1.31-4.24-.86-.65-1.27-2.02-2.15-3.6-2.15s-2.95.88-3.6 2.15c-1.52-.45-3.19-.19-4.24.86-1.05 1.05-1.31 2.72-.86 4.24-1.27.65-2.15 2.02-2.15 3.6s.88 2.95 2.15 3.6c-.45 1.52-.19 3.19.86 4.24 1.05 1.05 2.72 1.31 4.24.86.65 1.27 2.02 2.15 3.6 2.15s2.95-.88 3.6-2.15c1.52.45 3.19.19 4.24-.86 1.05-1.05 1.31-2.72.86-4.24 1.27-.65 2.15-2.02 2.15-3.6z"
        fill="#2563EB"
      />
      <path
        d="M10.48 16.37l-3.99-3.99 1.41-1.41 2.58 2.58 5.66-5.66 1.41 1.41-7.07 7.07z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export default function QuoteToCashShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("quoting");

  return (
    <div className="w-full rounded-[28px] sm:rounded-[34px] bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] text-left">
      {/* Top Tab Switcher - Clean Light Theme with Primary Color */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pb-7 border-b border-black/[0.06]">
        <button
          type="button"
          onClick={() => setActiveTab("quoting")}
          className={`cursor-pointer transition-all px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-[13.5px] font-medium tracking-wide ${
            activeTab === "quoting"
              ? "bg-[#4F46E5] text-white shadow-sm"
              : "bg-[#F3F4F6] text-[#4B5563] hover:text-black hover:bg-[#eaebee]"
          }`}
        >
          AI Quoting Assistant
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("order-entry")}
          className={`cursor-pointer transition-all px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-[13.5px] font-medium tracking-wide ${
            activeTab === "order-entry"
              ? "bg-[#4F46E5] text-white shadow-sm"
              : "bg-[#F3F4F6] text-[#4B5563] hover:text-black hover:bg-[#eaebee]"
          }`}
        >
          AI Order Entry Assistant
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("copilot")}
          className={`cursor-pointer transition-all px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-[13.5px] font-medium tracking-wide ${
            activeTab === "copilot"
              ? "bg-[#4F46E5] text-white shadow-sm"
              : "bg-[#F3F4F6] text-[#4B5563] hover:text-black hover:bg-[#eaebee]"
          }`}
        >
          AI Sales Copilot
        </button>
      </div>

      {/* TAB 1: AI QUOTING ASSISTANT */}
      {activeTab === "quoting" && (
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Authentic Content Only */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#4F46E5] border border-indigo-200/60 uppercase tracking-wider font-mono">
              Inbound RFQ to Quote
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#181C26] tracking-tight leading-snug">
              AI Quoting Assistant
            </h3>

            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#4B5563] font-normal">
              Turn inbound RFQs from emails, PDFs, spreadsheets, and WhatsApp into validated, sales-ready quotes in under 2 minutes—matching internal SKUs, customer tier pricing, and live stock with human-in-the-loop approval.
            </p>

            {/* Capability Feature Checklist */}
            <div className="pt-2 space-y-2.5 text-[13px] sm:text-[13.5px] text-slate-700">
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Ingests RFQs from emails, PDFs, spreadsheets, and WhatsApp</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Matches internal SKUs, contract pricing tiers, and real-time inventory</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Human-in-the-loop approval before final dispatch</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-6 py-2.5 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#4338CA] shadow-xs"
              >
                <span>Deploy AI Quoting</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Inbound to Quote Workflow Diagram */}
          <div className="lg:col-span-6 flex items-center justify-center p-0 overflow-hidden">
            <Image
              src="/ai-quoting-diagram.png"
              alt="Autonomous AI Quoting Assistant Workflow Diagram"
              width={1000}
              height={1000}
              className="w-full h-auto max-h-[460px] object-contain select-none"
              priority
            />
          </div>
        </div>
      )}

      {/* TAB 2: AI ORDER ENTRY ASSISTANT */}
      {activeTab === "order-entry" && (
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Authentic Content Only */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#4F46E5] border border-indigo-200/60 uppercase tracking-wider font-mono">
              Autonomous PO Ingestion
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#181C26] tracking-tight leading-snug">
              AI Order Entry Assistant
            </h3>

            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#4B5563] font-normal">
              Eliminate manual purchase order (PO) entry by parsing orders from emails, PDFs, spreadsheets, and scans—with built-in data validation before syncing to your ERP.
            </p>

            {/* Capability Feature Checklist */}
            <div className="pt-2 space-y-2.5 text-[13px] sm:text-[13.5px] text-slate-700">
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Eliminates repetitive manual PO typing across teams</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Parses scans, PDFs, emails, and spreadsheets accurately</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Built-in validation checks before committing to your ERP</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-6 py-2.5 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#4338CA] shadow-xs"
              >
                <span>Deploy Order Entry</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Inbound PO to ERP Workflow Diagram */}
          <div className="lg:col-span-6 flex items-center justify-center p-0 overflow-hidden">
            <Image
              src="/ai-order-entry-diagram.png"
              alt="Autonomous AI Order Entry Assistant Workflow Diagram"
              width={1000}
              height={1000}
              className="w-full h-auto max-h-[460px] object-contain select-none"
            />
          </div>
        </div>
      )}

      {/* TAB 3: AI SALES COPILOT */}
      {activeTab === "copilot" && (
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Authentic Content Only */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#4F46E5] border border-indigo-200/60 uppercase tracking-wider font-mono">
              Natural-Language Intelligence
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#181C26] tracking-tight leading-snug">
              AI Sales Copilot
            </h3>

            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#4B5563] font-normal">
              Ask natural-language questions across customers, orders, and inventory, recommend cross-sell products based on buyer behavior, and prioritize follow-ups on open quotes and reorder cycles.
            </p>

            {/* Capability Feature Checklist */}
            <div className="pt-2 space-y-2.5 text-[13px] sm:text-[13.5px] text-slate-700">
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Natural-language queries across CRM, ERP, orders, and stock</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Recommends best-fit cross-sell products based on buyer history</span>
              </div>
              <div className="flex items-center gap-2.5">
                <VerifiedTickBadge className="w-4.5 h-4.5" />
                <span>Proactively alerts reps on expiring quotes and restock cycles</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-6 py-2.5 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#4338CA] shadow-xs"
              >
                <span>Deploy Sales Copilot</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Conversational AI Copilot Diagram */}
          <div className="lg:col-span-6 flex items-center justify-center p-0 overflow-hidden">
            <Image
              src="/ai-sales-copilot-diagram.png"
              alt="Autonomous AI Sales Copilot Assistant Diagram"
              width={1000}
              height={1000}
              className="w-full h-auto max-h-[460px] object-contain select-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
