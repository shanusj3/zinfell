"use client";

import React, { useState } from "react";
import SectionEyebrow from "./SectionEyebrow";
import CtaButton from "./CtaButton";
import {
  FileText,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Zap,
  Clock,
  Sparkles,
  Layers,
  Database,
} from "lucide-react";

interface RfqScenario {
  id: string;
  tabLabel: string;
  sourceBadge: string;
  sourceType: "pdf" | "whatsapp" | "multi";
  clientName: string;
  location: string;
  rawInputTitle: string;
  rawInputSnippet: string;
  rawIssues: string[];
  pipelineSteps: string[];
  executionTime: string;
  quoteNumber: string;
  trn: string;
  lineItems: {
    sku: string;
    description: string;
    qty: number;
    unitPrice: string;
    total: string;
  }[];
  subtotal: string;
  vat: string;
  grandTotal: string;
  erpDestination: string;
}

const SCENARIOS: RfqScenario[] = [
  {
    id: "tender-pdf",
    tabLabel: "12-Page Tender PDF (Industrial Valves & Piping)",
    sourceBadge: "Incoming Supplier RFQ • PDF Attachment",
    sourceType: "pdf",
    clientName: "Vanguard Industrial Systems",
    location: "Enterprise Procurement",
    rawInputTitle: "RFQ-Industrial-Piping-Valves-RevC.pdf",
    rawInputSnippet: `Attn Sales Team:
Kindly quote your best wholesale price for Project #ENG-5028.
Item 1: 450 pcs Gate Valve 2" Class 150 Flanged RF Body A216 WCB trim 8.
Item 2: 180 pcs Ball Valve 1" 3-piece full port SS316 lever operated.
Delivery required directly to Central Facility Dock 3 by next Tuesday.
Payment terms: Net 60 days. Itemize applicable tax and freight.`,
    rawIssues: [
      "Non-standard engineering abbreviations (A216 WCB trim 8)",
      "Unformatted delivery site conditions & Net 60 payment terms",
      "Manual cross-referencing takes ~35 minutes per tender",
    ],
    pipelineSteps: [
      "Multi-modal OCR extracts table items & technical tolerances",
      "Fuzzy SKU matcher resolves aliases to internal ERP codes",
      "Tier-1 wholesale contract margins & live warehouse stock checked",
      "Applicable sales tax & freight logistics surcharge calculated",
    ],
    executionTime: "41 Seconds",
    quoteNumber: "QT-2026-IND-5028",
    trn: "TAX-ID-948201",
    lineItems: [
      {
        sku: "VLV-GT-150-02",
        description: "Gate Valve 2\" 150# Flanged WCB/Trim 8",
        qty: 450,
        unitPrice: "$520.00",
        total: "$234,000.00",
      },
      {
        sku: "VLV-BL-316-01",
        description: "Ball Valve 1\" 3-PC Full Port SS316",
        qty: 180,
        unitPrice: "$340.00",
        total: "$61,200.00",
      },
    ],
    subtotal: "$295,200.00",
    vat: "$14,760.00",
    grandTotal: "$309,960.00",
    erpDestination: "Synced with SAP S/4HANA & Odoo ERP",
  },
  {
    id: "whatsapp-urgent",
    tabLabel: "Instant Chat & Audio (Commercial Equipment)",
    sourceBadge: "Incoming Message • Voice Memo + Text",
    sourceType: "whatsapp",
    clientName: "Summit Engineering Contractors",
    location: "Commercial Infrastructure",
    rawInputTitle: "Customer Inquiry • Voice Audio (0:38)",
    rawInputSnippet: `[Voice Memo Transcription - 38s]:
"Hello team, we need an urgent quote for 300 units Schneider 32A three-phase MCB breakers and 120 units Philips commercial LED floodlights 100W IP65 for site handover this Thursday. Please send formal quotation format urgently."

Follow-up Message:
"Also add 40 rolls 2.5mm copper single-core wiring (red). Account ID: SUMMIT-8491. Deliver to site dock."`,
    rawIssues: [
      "Voice memo audio transcription mixed with urgent site terms",
      "Missing exact product codes (needs brand catalog lookup)",
      "Urgent same-week delivery requirement flagged",
    ],
    pipelineSteps: [
      "Speech-to-text audio ingestion & entity extraction in 3.2s",
      "Catalog alias matching: 'Schneider 32A' → Acti9 iC60N MCB",
      "Customer credit limit & payment term automated verification",
      "Formal PDF Commercial Quote created & notification queued",
    ],
    executionTime: "34 Seconds",
    quoteNumber: "QT-2026-ENG-7714",
    trn: "TAX-ID-482910",
    lineItems: [
      {
        sku: "SCH-ACT9-32A-3P",
        description: "Schneider Acti9 iC60N 32A 3P MCB Breaker",
        qty: 300,
        unitPrice: "$115.00",
        total: "$34,500.00",
      },
      {
        sku: "PHL-FLD-100W-IP65",
        description: "Philips Essential SmartBright 100W LED",
        qty: 120,
        unitPrice: "$280.00",
        total: "$33,600.00",
      },
      {
        sku: "DCB-WR-2.5MM-RD",
        description: "Industrial 2.5mm Cu/PVC Single Core (100m Roll)",
        qty: 40,
        unitPrice: "$165.00",
        total: "$6,600.00",
      },
    ],
    subtotal: "$74,700.00",
    vat: "$3,735.00",
    grandTotal: "$78,435.00",
    erpDestination: "Dispatched to CRM & Accounting System",
  },
  {
    id: "multi-currency",
    tabLabel: "Cross-Border Multi-Currency PO (USD / EUR / GBP)",
    sourceBadge: "Cross-Border Procurement • Multi-Vendor Invoices",
    sourceType: "multi",
    clientName: "Global Trade & Logistics Corp",
    location: "International Operations",
    rawInputTitle: "PO-International-Consolidated-Shipment.pdf",
    rawInputSnippet: `Vendor A (Germany): €42,500 for Siemens S7-1500 PLC modules (FOB Hamburg)
Vendor B (USA): $18,200 for Honeywell precision pressure sensors
Vendor C (UK): £8,400 for sensor mounting brackets & cabling
Customer requires unified quotation in USD with landed-cost factor & customs duty.`,
    rawIssues: [
      "3 currencies (USD, EUR, GBP) with fluctuating foreign exchange rates",
      "Customs tariff code calculation & freight apportionment",
      "Complex landed-cost formula required before customer quote",
    ],
    pipelineSteps: [
      "Live interbank FX rates queried for EUR, GBP, and USD",
      "Harmonized System (HS) tariff code customs duty automated lookup",
      "Landed-cost formula applied per line item based on weight & value",
      "Consolidated commercial quote drafted with full audit trail",
    ],
    executionTime: "45 Seconds",
    quoteNumber: "QT-2026-GLB-9102",
    trn: "TAX-ID-918237",
    lineItems: [
      {
        sku: "SMS-S715-CPU-01",
        description: "Siemens S7-1500 CPU Controller (Landed USD)",
        qty: 10,
        unitPrice: "$4,850.00",
        total: "$48,500.00",
      },
      {
        sku: "HW-PRS-TX-04",
        description: "Honeywell Precision Pressure Transmitter",
        qty: 25,
        unitPrice: "$820.00",
        total: "$20,500.00",
      },
    ],
    subtotal: "$69,000.00",
    vat: "$3,450.00",
    grandTotal: "$72,450.00",
    erpDestination: "Synced with Oracle Cloud ERP & Microsoft D365",
  },
];

export default function RfqDemo() {
  const [activeTab, setActiveTab] = useState<string>("tender-pdf");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulatedProgress, setSimulatedProgress] = useState<number>(100);

  const scenario = SCENARIOS.find((s) => s.id === activeTab) || SCENARIOS[0];

  const handleSimulate = () => {
    setIsSimulating(true);
    setSimulatedProgress(15);
    const t1 = setTimeout(() => setSimulatedProgress(55), 400);
    const t2 = setTimeout(() => setSimulatedProgress(85), 850);
    const t3 = setTimeout(() => {
      setSimulatedProgress(100);
      setIsSimulating(false);
    }, 1300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  return (
    <section
      id="rfq-demo"
      aria-labelledby="rfq-demo-heading"
      className="relative isolate overflow-hidden bg-[#FDFCFC] py-20 sm:py-24 lg:py-28 text-black border-t border-black/5"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl flex flex-col items-center text-center mb-12 sm:mb-14">
          <SectionEyebrow>LIVE PRODUCTION WORKFLOW • ENTERPRISE OPERATIONS</SectionEyebrow>
          <h2
            id="rfq-demo-heading"
            className="text-3xl font-normal leading-[1.2] tracking-tight text-[#1f1f1f] sm:text-4xl lg:text-[2.65rem] xl:text-[2.85rem]"
          >
            From Messy Customer RFQ to ERP Quotation in 45 Seconds
          </h2>
          <p className="mt-4 max-w-2xl text-[14.5px] sm:text-[15.5px] lg:text-[16px] leading-relaxed text-[#4a4a4a] font-normal">
            B2B enterprises receive dozens of complex customer inquiries daily across emails, PDFs, and chat channels.
            Watch how our custom AI agents parse, validate, and convert unstructured trade inquiries into production-ready ERP quotes in seconds with zero manual data entry.
          </p>
        </div>

        {/* Interactive Scenario Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
          {SCENARIOS.map((s) => {
            const isActive = s.id === activeTab;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveTab(s.id);
                  handleSimulate();
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-[13.5px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-black text-white shadow-sm"
                    : "bg-white text-black/75 border border-black/10 hover:border-black/30 hover:bg-black/[0.02]"
                }`}
              >
                {s.sourceType === "pdf" && <FileText className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-500"}`} />}
                {s.sourceType === "whatsapp" && <MessageSquare className={`w-3.5 h-3.5 ${isActive ? "text-emerald-400" : "text-emerald-600"}`} />}
                {s.sourceType === "multi" && <Layers className={`w-3.5 h-3.5 ${isActive ? "text-sky-300" : "text-sky-600"}`} />}
                <span>{s.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* The 3-Column / 3-Stage Transformation Card */}
        <div className="rounded-[26px] sm:rounded-[32px] bg-white border border-black/[0.08] shadow-[0_4px_30px_-6px_rgba(0,0,0,0.05)] overflow-hidden p-5 sm:p-7 lg:p-8">
          
          {/* Card Top Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-medium text-slate-500">
                ACTIVE AI EXTRACTION PIPELINE
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="hidden sm:inline text-xs font-medium text-black">
                {scenario.clientName} ({scenario.location})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-mono font-semibold border border-emerald-200/80">
                <Clock className="w-3 h-3 text-emerald-600" />
                <span>Execution: {scenario.executionTime}</span>
              </span>

              <button
                type="button"
                onClick={handleSimulate}
                disabled={isSimulating}
                className="inline-flex items-center gap-1.5 rounded-full bg-black/5 hover:bg-black/10 px-3 py-1 text-xs font-medium text-black transition-colors cursor-pointer"
                title="Re-run pipeline simulation"
              >
                <Sparkles className={`w-3 h-3 ${isSimulating ? "animate-spin text-indigo-600" : "text-black"}`} />
                <span>{isSimulating ? "Extracting..." : "Re-Simulate"}</span>
              </button>
            </div>
          </div>

          {/* Progress Bar (Visualizing the execution) */}
          {isSimulating && (
            <div className="mb-6 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-black h-full transition-all duration-300 ease-out"
                style={{ width: `${simulatedProgress}%` }}
              />
            </div>
          )}

          {/* 3-Stage Pipeline Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
            
            {/* STAGE 1: Raw Unstructured Customer Input (Left, col-span-5) */}
            <div className="lg:col-span-5 flex flex-col rounded-2xl bg-[#FAF9F8] border border-black/[0.06] p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-black text-white text-[11px] font-mono font-bold">
                    01
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Raw Customer Input
                  </span>
                </div>
                <span className="rounded-full bg-amber-50 text-amber-700 px-2.5 py-0.5 text-[11px] font-mono font-medium border border-amber-200">
                  Unstructured
                </span>
              </div>

              {/* Source Document Card */}
              <div className="rounded-xl bg-white p-4 border border-black/5 shadow-2xs space-y-3">
                <div className="flex items-center gap-2.5">
                  {scenario.sourceType === "pdf" ? (
                    <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                  ) : (
                    <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                  <span className="text-xs font-mono font-medium text-black truncate">
                    {scenario.rawInputTitle}
                  </span>
                </div>

                <div className="rounded-lg bg-slate-50/80 p-3 font-mono text-[11px] sm:text-[11.5px] leading-relaxed text-slate-700 whitespace-pre-line border border-slate-200/60 max-h-[170px] overflow-y-auto">
                  {scenario.rawInputSnippet}
                </div>
              </div>

              {/* Friction / Extraction Challenges */}
              <div className="mt-4 pt-3 border-t border-black/5 space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                  Manual Friction Detected
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {scenario.rawIssues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* STAGE 2: Autonomous Agent Pipeline (Middle, col-span-2) */}
            <div className="lg:col-span-2 flex flex-col justify-center items-center py-4 lg:py-0 px-2 text-center">
              <div className="hidden lg:flex flex-col items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white shadow-md">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs font-semibold text-black tracking-tight">
                  Zinfell AI Agent
                </span>
                <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  ⚡ Automated Pipeline
                </span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-black to-emerald-500 my-1" />
                <ArrowRight className="h-4 w-4 text-emerald-600 rotate-90" />
              </div>

              {/* Mobile Arrow */}
              <div className="flex lg:hidden items-center justify-center gap-2 py-2 text-xs font-mono font-semibold text-emerald-700">
                <Zap className="h-4 w-4 text-emerald-600" />
                <span>AI Agent Extracted &amp; Validated in {scenario.executionTime}</span>
                <ArrowRight className="h-4 w-4 text-emerald-600" />
              </div>
            </div>

            {/* STAGE 3: Production ERP Quotation Output (Right, col-span-5) */}
            <div className="lg:col-span-5 flex flex-col rounded-2xl bg-[#FAF9F8] border border-black/[0.06] p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-white text-[11px] font-mono font-bold">
                    02
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    Production Quote
                  </span>
                </div>
                <span className="rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-[11px] font-mono font-medium border border-emerald-200">
                  100% ERP-Ready
                </span>
              </div>

              {/* Structured Quote Preview Box */}
              <div className="rounded-xl bg-white p-4 border border-black/5 shadow-2xs space-y-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs pb-2 border-b border-black/5">
                    <div>
                      <strong className="block text-black font-semibold">{scenario.quoteNumber}</strong>
                      <span className="text-[11px] text-slate-500">{scenario.trn}</span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Approved
                    </span>
                  </div>

                  {/* Line Items Table */}
                  <div className="mt-3 space-y-2">
                    {scenario.lineItems.map((item) => (
                      <div
                        key={item.sku}
                        className="rounded-lg bg-slate-50/70 p-2.5 border border-slate-200/60 text-xs flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[10.5px] text-indigo-600 font-semibold block">
                            {item.sku}
                          </span>
                          <span className="text-black font-medium text-[11.5px] block truncate">
                            {item.description}
                          </span>
                          <span className="text-[10.5px] text-slate-500">
                            Qty: {item.qty} × {item.unitPrice}
                          </span>
                        </div>
                        <span className="font-mono font-semibold text-black text-xs shrink-0">
                          {item.total}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtotals & Grand Total */}
                <div className="pt-3 border-t border-black/5 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal:</span>
                    <span className="font-mono">{scenario.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Applicable Tax:</span>
                    <span className="font-mono">{scenario.vat}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-black pt-1 border-t border-black/5 text-sm">
                    <span>Grand Total:</span>
                    <span className="font-mono text-emerald-700">{scenario.grandTotal}</span>
                  </div>
                </div>
              </div>

              {/* Destination badge */}
              <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 text-[11px] font-mono">
                  <Database className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{scenario.erpDestination}</span>
                </span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Automated</span>
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Execution Steps Banner */}
          <div className="mt-7 pt-6 border-t border-black/5 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            {scenario.pipelineSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 border border-slate-200/60"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-slate-700 leading-snug">{step}</span>
              </div>
            ))}
          </div>

          {/* Action CTA within card */}
          <div className="mt-8 pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h3 className="text-sm sm:text-base font-semibold text-black">
                Want to automate this exact workflow for your sales &amp; procurement teams?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                We engineer production agent pipelines connected to SAP, Odoo, Oracle, NetSuite, and custom CRMs in 2 to 3 weeks.
              </p>
            </div>

            <CtaButton href="/contact">
              Deploy This Workflow
            </CtaButton>
          </div>

        </div>
      </div>
    </section>
  );
}
