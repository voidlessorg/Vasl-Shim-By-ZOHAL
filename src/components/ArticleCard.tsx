/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Article } from "../types";
import { Clock, Calendar, ArrowUpRight, MessageSquareCode } from "lucide-react";

interface ArticleCardProps {
  key?: React.Key;
  article: Article;
  isEnglish: boolean;
  onOpen: (article: Article) => void;
}

export default function ArticleCard({ article, isEnglish, onOpen }: ArticleCardProps) {
  // Select styling based on category
  const isTutorial = article.category === "tutorial";
  const badgeColor = isTutorial
    ? "text-terminal border-terminal/20 bg-terminal/5"
    : "text-gold border-gold/20 bg-gold/5";

  return (
    <article
      onClick={() => onOpen(article)}
      className="group bg-surface-dark/40 hover:bg-surface-dark/80 rounded-lg p-5 border border-white/5 hover:border-terminal/50 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 relative overflow-hidden"
      id={`article-card-${article.id}`}
    >
      {/* Decorative subtle lighting effects */}
      <span className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-terminal/10 to-transparent blur-md transition-opacity duration-300 opacity-20 group-hover:opacity-100" />

      <div className="space-y-3">
        {/* Category Badge & Duration Metadata */}
        <div className="flex flex-wrap items-center justify-between text-[11px] font-mono select-none">
          <span className={`px-2 py-0.5 rounded border ${badgeColor} font-sans text-xs`}>
            {isEnglish ? article.category.toUpperCase() : article.categoryPersian}
          </span>

          <div className="flex items-center gap-2.5 text-white/50">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-gold" />
              <span>
                {article.readTime}{" "}
                {isEnglish ? "min read" : "دقیقه مطالعه"}
              </span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-white/40" />
              <span>{article.date}</span>
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-white group-hover:text-gold transition-colors font-sans line-clamp-2 leading-relaxed text-right" dir="rtl">
          {article.title}
        </h3>

        {/* Sneak Peek text */}
        <p className="text-xs text-white/60 leading-relaxed font-sans line-clamp-3 text-right" dir="rtl">
          {article.summary}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-1 select-none">
        {/* Dynamic Tags */}
        <div className="flex flex-wrap gap-1" dir="rtl">
          {article.tags.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-[9.5px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Continue reading Indicator */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-white/50 group-hover:text-terminal duration-300 text-[11px]">
          <span>{isEnglish ? "Continue" : "ادامه مطلب"}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </article>
  );
}
