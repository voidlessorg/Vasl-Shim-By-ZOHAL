/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FinderMethod, Download, OSOption, ISPOption } from "../types";
import { Terminal, ShieldAlert, Cpu, Network, ArrowLeft, Download as DownloadIcon, HelpCircle, CheckCircle2, Copy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SmartFinderProps {
  finderMethods: FinderMethod[];
  downloads: Download[];
  isEnglish: boolean;
  onDownloadRequest: (downloadId: string) => void;
  osOptions?: OSOption[];
  ispOptions?: ISPOption[];
}

export default function SmartFinder({
  finderMethods,
  downloads,
  isEnglish,
  onDownloadRequest,
  osOptions = [],
  ispOptions = [],
}: SmartFinderProps) {
  // Use passed options or fallback defaults
  const OS_OPTIONS = osOptions.length ? osOptions : [
    { value: "android", labelFa: "اندروید", labelEn: "Android" },
    { value: "ios", labelFa: "آیفون / آیپد (iOS)", labelEn: "iPhone / iPad (iOS)" },
    { value: "windows", labelFa: "ویندوز", labelEn: "Windows" },
    { value: "macos", labelFa: "مک‌اواس", labelEn: "macOS" },
  ];

  const ISP_OPTIONS = ispOptions.length ? ispOptions : [
    { value: "irancell_hamrah", labelFa: "ایرانسل / همراه اول", labelEn: "Irancell / Hamrah Aval" },
    { value: "rightel", labelFa: "رایتل", labelEn: "Rightel" },
    { value: "adsl", labelFa: "اینترنت خانگی / ADSL", labelEn: "Home Broadband / ADSL" },
    { value: "all", labelFa: "همه اپراتورها", labelEn: "All Networks" },
  ];

  const [selectedOS, setSelectedOS] = useState(OS_OPTIONS[0]?.value || "android");
  const [selectedISP, setSelectedISP] = useState(ISP_OPTIONS[0]?.value || "irancell_hamrah");
  const [resultMethod, setResultMethod] = useState<FinderMethod | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [hasSearched, setHasSearched] = useState(false);


  const handleFindMethod = () => {
    // Search logic
    const matched = finderMethods.find(
      (m) =>
        (m.os === selectedOS || m.os === "all") &&
        (m.isp === selectedISP || m.isp === "all")
    );

    // Fallback: search for any method with same OS
    const fallback = matched || finderMethods.find((m) => m.os === selectedOS);

    setResultMethod(fallback || null);
    setHasSearched(true);
  };

  const getLinkedDownload = (downloadId?: string): Download | undefined => {
    if (!downloadId) return undefined;
    return downloads.find((d) => d.id === downloadId);
  };

  const handleCopyStep = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div className="glass rounded-xl p-6 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between" id="finder-component">
      {/* Decorative vertical color accent lines */}
      <div className="absolute top-0 right-0 w-1 h-full bg-gold animate-pulse-slow" />
      <div className="absolute top-0 left-0 w-1.5 h-16 bg-terminal" />

      <div>
        {/* Title Section */}
        <div className="flex items-center justify-between mb-5 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-gold" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/50">
              {isEnglish ? "Smart Finder" : "جستجوگر هوشمند"}
            </span>
          </div>
          <span className="text-[11px] font-mono text-gold bg-gold/15 px-2 py-0.5 rounded border border-gold/20">
            {isEnglish ? "v1.2 Active" : "فعال - ۱۴۰۵/۰۳"}
          </span>
        </div>

        {/* Dynamic Questionnaire Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/70 mb-2 mr-1 flex items-center gap-1.5 justify-start">
              <Terminal className="w-3 h-3 text-terminal" />
              <span>{isEnglish ? "Select your Operating System:" : "سیستم‌عامل خود را انتخاب کنید:"}</span>
            </label>
            <select
              value={selectedOS}
              onChange={(e) => {
                setSelectedOS(e.target.value);
                setHasSearched(false);
              }}
              className="w-full bg-surface-dark border border-white/10 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-terminal focus:ring-1 focus:ring-terminal/30 transition-all cursor-pointer font-sans"
              id="os-selector"
            >
              {OS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {isEnglish ? opt.labelEn : opt.labelFa}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/70 mb-2 mr-1 flex items-center gap-1.5 justify-start">
              <Network className="w-3.5 h-3.5 text-gold" />
              <span>{isEnglish ? "Select your ISP / Network Type:" : "نوع اینترنت:"}</span>
            </label>
            <select
              value={selectedISP}
              onChange={(e) => {
                setSelectedISP(e.target.value);
                setHasSearched(false);
              }}
              className="w-full bg-surface-dark border border-white/10 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-terminal focus:ring-1 focus:ring-terminal/30 transition-all cursor-pointer font-sans"
              id="isp-selector"
            >
              {ISP_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {isEnglish ? opt.labelEn : opt.labelFa}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleFindMethod}
            className="w-full py-2.5 mt-2 bg-gradient-to-r from-surface-bright to-surface-dark text-white rounded border border-white/15 hover:border-gold hover:text-gold text-xs font-medium transition-all duration-300 shadow-sm hover:shadow-gold/10 font-display flex items-center justify-center gap-1.5 active:scale-[0.98]"
            id="find-benefit-btn"
          >
            <span>{isEnglish ? "Find Best Bypass Method" : "یافتن بهترین روش"}</span>
            <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
          </button>
        </div>
      </div>

      {/* Transition Results Drawer inside the sidebar to save space */}
      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-5 pt-4 border-t border-white/10"
            id="finder-results-section"
          >
            {resultMethod ? (
              <div className="space-y-3 text-right" dir={isEnglish ? "ltr" : "rtl"}>
                <div className="flex items-center gap-1.5 text-terminal font-display text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{isEnglish ? "Optimal Method Found:" : "روش بهینه یافت شد:"}</span>
                </div>
                
                <h4 className="text-xs font-bold text-white leading-relaxed font-sans">
                  {resultMethod.title}
                </h4>

                <p className="text-[10.5px] text-white/60 leading-relaxed font-sans">
                  {resultMethod.description}
                </p>

                {/* Steps Accordion */}
                <div className="space-y-1.5">
                  <p className="text-[9.5px] font-mono text-gold uppercase tracking-wider">
                    {isEnglish ? "Execution Steps:" : "گام‌های اجرا:"}
                  </p>
                  <div className="space-y-1 bg-black/40 p-2 rounded border border-white/5 max-h-40 overflow-y-auto">
                    {resultMethod.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-1 justify-between text-[11px] group text-white/80 hover:text-white transition-all py-1 border-b border-white/5 last:border-none"
                      >
                        <div className="flex gap-1">
                          <span className="text-[9px] font-mono text-terminal bg-terminal/10 px-1 rounded h-4 flex items-center mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed font-sans text-start pr-1">{step}</span>
                        </div>
                        <button
                          onClick={() => handleCopyStep(step, idx)}
                          className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-gold text-white/40 transition-opacity"
                          title="Copy step"
                        >
                          {copiedIndex === idx ? (
                            <span className="text-[8px] font-mono text-terminal">Copied!</span>
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linked download element */}
                {getLinkedDownload(resultMethod.downloadId) && (
                  <div className="mt-2.5 bg-gold/5 p-2 rounded border border-gold/15 flex items-center justify-between text-xs transition-hover hover:bg-gold/10">
                    <div className="flex flex-col text-start">
                      <span className="text-[10px] text-gold/80 font-mono">
                        {isEnglish ? "RECOMMENDED TOOL" : "ابزار پیشنهادی"}
                      </span>
                      <span className="font-bold text-white text-[11px] font-sans">
                        {getLinkedDownload(resultMethod.downloadId)?.titlePersian}
                      </span>
                    </div>

                    <button
                      onClick={() => onDownloadRequest(resultMethod.downloadId!)}
                      className="bg-gold hover:bg-gold-hover text-bg-dark font-semibold text-xs px-2.5 py-1 rounded flex items-center gap-1 transition-colors"
                    >
                      <DownloadIcon className="w-3 h-3" />
                      <span>{isEnglish ? "Get APK" : "دریافت"}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-2 text-white/50 text-xs">
                <ShieldAlert className="w-8 h-8 text-gold mx-auto mb-1 opacity-70 animate-bounce" />
                <p>{isEnglish ? "Connection profile is pending." : "روش متناظر در لیست وجود ندارد، لطفاً از ابزارهای همگانی یا سایفون استفاده کنید."}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
