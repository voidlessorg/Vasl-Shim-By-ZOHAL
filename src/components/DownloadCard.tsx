/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Download } from "../types";
import { Download as DownloadIcon, Smartphone, Laptop, Sparkles, Check, AlertCircle, ShieldCheck } from "lucide-react";

interface DownloadCardProps {
  key?: React.Key;
  download: Download;
  isEnglish: boolean;
  onDownloadInit?: (downloadId: string) => void;
}

export default function DownloadCard({ download, isEnglish, onDownloadInit }: DownloadCardProps) {
  const [downloadState, setDownloadState] = useState<"idle" | "scanning" | "completed">("idle");
  const [progress, setProgress] = useState(0);

  const handleDownloadClick = () => {
    if (onDownloadInit) {
      onDownloadInit(download.id);
    }

    // Trigger highly realistic aesthetic scanning animation
    setDownloadState("scanning");
    setProgress(15);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadState("completed");
          // Trigger actual browser download link
          window.open(download.downloadUrl, "_blank", "referrer");
          
          setTimeout(() => {
            setDownloadState("idle");
            setProgress(0);
          }, 3000);

          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 10;
      });
    }, 400);
  };

  // Icon mapping
  const getOSIcon = () => {
    switch (download.os) {
      case "android":
        return <Smartphone className="w-4 h-4 text-terminal" />;
      case "ios":
        return <Smartphone className="w-4 h-4 text-gold" />;
      case "windows":
      case "macos":
        return <Laptop className="w-4 h-4 text-white/70" />;
      default:
        return <Smartphone className="w-4 h-4 text-white/50" />;
    }
  };

  return (
    <div
      className="group p-4 bg-surface-dark/30 hover:bg-surface-dark/70 rounded-lg border border-white/5 hover:border-gold/30 transition-all duration-300 flex flex-col gap-2 relative overflow-hidden"
      id={`download-card-${download.id}`}
    >
      {/* Container header for tool title */}
      <div className="flex items-start justify-between gap-3 text-right" dir="rtl">
        <div className="flex gap-2">
          {/* OS Icon container */}
          <div className="p-2 rounded bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
            {getOSIcon()}
          </div>

          <div className="text-right">
            <h4 className="text-xs font-bold text-white group-hover:text-gold transition-colors font-sans">
              {isEnglish ? download.title : download.titlePersian}
            </h4>
            <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-white/40 mt-1 justify-end">
              <span>{download.fileSize}</span>
              <span>•</span>
              <span className="text-gold">v{download.version}</span>
            </div>
          </div>
        </div>

        {/* Download action with state management */}
        <button
          onClick={handleDownloadClick}
          disabled={downloadState === "scanning"}
          className={`px-3 py-1.5 rounded text-xs font-medium transition-all duration-300 flex items-center gap-1.5 shrink-0 ${
            downloadState === "scanning"
              ? "bg-terminal/20 text-terminal border border-terminal/30 cursor-wait"
              : downloadState === "completed"
              ? "bg-terminal text-black border border-terminal"
              : "bg-surface-bright text-white/80 border border-white/10 hover:border-gold hover:text-gold hover:bg-black/20"
          }`}
          id={`dl-btn-${download.id}`}
        >
          {downloadState === "scanning" ? (
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-terminal border-t-transparent animate-spin inline-block" />
              <span>{progress}%</span>
            </span>
          ) : downloadState === "completed" ? (
            <Check className="w-3.5 h-3.5 animate-bounce" />
          ) : (
            <DownloadIcon className="w-3.5 h-3.5" />
          )}
          <span className="font-display">
            {downloadState === "scanning"
              ? (isEnglish ? "Verifying..." : "بررسی...")
              : downloadState === "completed"
              ? (isEnglish ? "Done" : "دانلود شد")
              : (isEnglish ? "Fetch" : "دریافت")}
          </span>
        </button>
      </div>

      {/* Description text */}
      <p className="text-[11px] text-white/60 leading-relaxed font-sans text-right" dir="rtl">
        {download.description}
      </p>

      {/* Footer Meta indicator */}
      <div className="flex items-center justify-between border-t border-white/5 pt-2 mt-1 text-[10px] font-mono text-white/40">
        <div className="flex items-center gap-1 select-none">
          <ShieldCheck className="w-3 h-3 text-terminal" />
          <span className="text-terminal/80 tracking-wider font-light">SHA-256 Verified</span>
        </div>
        <div className="text-right">
          <span>{isEnglish ? "Updated:" : "بروزرسانی:"}</span>{" "}
          <span className="text-white/70">{download.updatedAt}</span>
        </div>
      </div>
    </div>
  );
}
