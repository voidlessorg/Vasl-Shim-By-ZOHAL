/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Article } from "../types";
import { X, Calendar, Clock, Share2, Tag, Copy, Sparkles } from "lucide-react";
import { motion } from "motion/react";

// Inline formatting helper to build beautiful text style injections
const renderInlineFormatting = (text: string) => {
  // Regex matches:
  // 1. [color:gold](text) or [رنگ:طلایی](text)
  // 2. [color:green](text) or [رنگ:سبز](text)
  // 3. [color:red](text) or [رنگ:قرمز](text)
  // 4. [text](url) -> standard markdown link
  const regex = /\[(color:gold|رنگ:طلایی|color:green|رنگ:سبز|color:red|رنگ:قرمز)\]\(([^)]+)\)|\[([^\]]+)\]\(([^)]+)\)/g;
  
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  let keyIdx = 0;
  
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      elements.push(text.substring(lastIndex, match.index));
    }
    
    if (match[1]) {
      const colorType = match[1];
      const inlineText = match[2];
      
      let colorClass = "";
      if (colorType === "color:gold" || colorType === "رنگ:طلایی") colorClass = "text-gold font-medium";
      else if (colorType === "color:green" || colorType === "رنگ:سبز") colorClass = "text-terminal font-medium";
      else if (colorType === "color:red" || colorType === "رنگ:قرمز") colorClass = "text-red-500 font-medium";
      
      elements.push(
        <span key={`col-${keyIdx++}`} className={colorClass}>
          {inlineText}
        </span>
      );
    } else {
      const linkText = match[3];
      const linkUrl = match[4];
      
      elements.push(
        <a
          key={`lnk-${keyIdx++}`}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold hover:text-white underline decoration-gold/30 hover:decoration-white underline-offset-4 transition-colors font-medium mx-1"
        >
          {linkText}
        </a>
      );
    }
    
    lastIndex = regex.lastIndex;
  }
  
  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }
  
  return elements.length > 0 ? <>{elements}</> : text;
};

// Paragraph/Block-level element formatter
const renderFormattedParagraph = (para: string, idx: number) => {
  const trimmed = para.trim();
  
  // 1. Box / Banner check
  if (trimmed.startsWith("[box:gold]") || trimmed.startsWith("[کادر:طلایی]")) {
    const rawContent = trimmed.replace(/^\[(box:gold|کادر:طلایی)\]/, "").trim();
    return (
      <div key={idx} className="border-r-2 border-gold bg-gold/5 p-4 rounded-l my-3 text-right text-gold/95 font-sans leading-relaxed">
        {renderInlineFormatting(rawContent)}
      </div>
    );
  }
  
  if (trimmed.startsWith("[box:green]") || trimmed.startsWith("[کادر:سبز]") || trimmed.startsWith("[box:terminal]")) {
    const rawContent = trimmed.replace(/^\[(box:green|کادر:سبز|box:terminal)\]/, "").trim();
    return (
      <div key={idx} className="border-r-2 border-terminal bg-terminal/5 p-4 rounded-l my-3 text-right text-terminal/90 font-sans leading-relaxed">
        {renderInlineFormatting(rawContent)}
      </div>
    );
  }

  if (trimmed.startsWith("[box:red]") || trimmed.startsWith("[کادر:قرمز]") || trimmed.startsWith("[box:danger]")) {
    const rawContent = trimmed.replace(/^\[(box:red|کادر:قرمز|box:danger)\]/, "").trim();
    return (
      <div key={idx} className="border-r-2 border-red-500 bg-red-950/20 p-4 rounded-l my-3 text-right text-red-400 font-sans leading-relaxed border-opacity-70">
        {renderInlineFormatting(rawContent)}
      </div>
    );
  }

  // 2. Button Check: [button:TEXT](URL) or [دکمه:TEXT](URL)
  const btnRegex = /^\[(button|دکمه):([^\]]+)\]\(([^)]+)\)$/;
  const btnMatch = trimmed.match(btnRegex);
  if (btnMatch) {
    const btnText = btnMatch[2];
    const btnUrl = btnMatch[3];
    return (
      <div key={idx} className="my-4 text-center">
        <a
          href={btnUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gold hover:bg-gold-hover text-bg-dark font-sans font-bold text-xs transition-all shadow-lg shadow-gold/10 hover:shadow-gold/25 cursor-pointer active:scale-95"
        >
          <span>{btnText}</span>
        </a>
      </div>
    );
  }

  // 3. Regular paragraph (render inline formatting)
  return (
    <p key={idx} className="font-sans leading-7 text-right text-white/80">
      {renderInlineFormatting(trimmed)}
    </p>
  );
};

interface ArticleReaderProps {
  article: Article;
  onClose: () => void;
  isEnglish: boolean;
}

export default function ArticleReader({ article, onClose, isEnglish }: ArticleReaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isTutorial = article.category === "tutorial";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      {/* Outer Dismissal Click Zone */}
      <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

      {/* Reader Container */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        className="relative w-full max-w-3xl glass rounded-xl border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        id="article-reader-modal"
      >
        {/* Banner Image */}
        <div className="relative w-full h-48 sm:h-64 overflow-hidden bg-bg-dark border-b border-white/5">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient shading */}
          <span className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent" />
          
          {/* Action floating header overlay */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white/80 hover:text-white transition-colors border border-white/10"
              title="Close"
              id="close-reader-btn"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Quick Share */}
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-md bg-black/75 hover:bg-black/90 text-gold text-xs border border-white/10 flex items-center gap-1.5 transition-colors"
              title="Copy Link"
              id="share-article-btn"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? (isEnglish ? "Copied!" : "کپی شد!") : (isEnglish ? "Share" : "اشتراک")}</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-right flex-1 scrollbar" dir="rtl">
          
          {/* Header metadata */}
          <div className="flex flex-wrap items-center gap-3 text-xs justify-start font-mono text-white/50 border-b border-white/5 pb-4">
            <span className={`px-2 py-0.5 rounded border text-[11px] font-sans ${isTutorial ? "text-terminal border-terminal/20 bg-terminal/5" : "text-gold border-gold/20 bg-gold/5"}`}>
              {isEnglish ? article.category.toUpperCase() : article.categoryPersian}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-white/40" />
              <span>{article.date}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>{article.readTime} {isEnglish ? "min" : "دقیقه مطالعه"}</span>
            </span>
          </div>

          {/* Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug font-sans">
            {article.title}
          </h2>

          {/* Interactive Sparkle summary header card */}
          <div className="p-4 rounded-lg bg-surface-bright/20 border border-gold/15 text-gold text-xs leading-relaxed flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <div className="text-start flex-1" dir="rtl">
              <span className="font-bold underline block mb-1">خلاصه سریع:</span>
              <p className="text-white/80">{article.summary}</p>
            </div>
          </div>

          {/* Rich Content paragraphs */}
          <div className="space-y-4 text-sm text-white/80 leading-relaxed font-sans text-justify">
            {article.content.split("\n\n").map((para, idx) => {
              if (para.startsWith("###")) {
                // Section header rendering
                return (
                  <h4 key={idx} className="text-sm font-bold text-gold border-r-2 border-gold pr-2 py-0.5 mt-5 text-start font-display">
                    {para.replace("###", "").trim()}
                  </h4>
                );
              }
              if (para.startsWith("-") || para.startsWith("*")) {
                // List rendering
                return (
                  <ul key={idx} className="list-disc list-inside space-y-1.5 text-right pr-2 animate-fadeIn">
                    {para.split("\n").map((li, liIdx) => (
                      <li key={liIdx} className="text-white/70">
                        {renderInlineFormatting(li.replace(/^[\s-*]+/, "").trim())}
                      </li>
                    ))}
                  </ul>
                );
              }
              return renderFormattedParagraph(para, idx);
            })}
          </div>

          {/* Tag Footer */}
          <div className="border-t border-white/5 pt-4 mt-6 flex flex-wrap items-center gap-2 justify-start select-none">
            <Tag className="w-3.5 h-3.5 text-white/40" />
            {article.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] font-mono text-white/50 bg-white/5 px-2.5 py-0.5 rounded border border-white/5 hover:border-white/10 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>
      </motion.div>
    </div>
  );
}
