/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import initialData from "./data.json";
import { Article, Download, FinderMethod, OSOption, ISPOption } from "./types";
import Navbar from "./components/Navbar";
import SmartFinder from "./components/SmartFinder";
import ArticleCard from "./components/ArticleCard";
import ArticleReader from "./components/ArticleReader";
import DownloadCard from "./components/DownloadCard";

import { Download as DownloadIcon, BookOpen, Sparkles, Shield, Heart, Terminal, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Config States
  const [isEnglish, setIsEnglish] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState("finder");

  // Dynamic Data States (supporting the Visual Content Studio hub)
  const [articles, setArticles] = useState<Article[]>(initialData.articles as Article[]);
  const [downloads, setDownloads] = useState<Download[]>(initialData.downloads as Download[]);
  const [finderMethods] = useState<FinderMethod[]>(initialData.finderMethods as FinderMethod[]);
  const [osOptions] = useState<OSOption[]>((initialData as any).osOptions || []);
  const [ispOptions] = useState<ISPOption[]>((initialData as any).ispOptions || []);

  // Selected Article for Immersive Modal Reader
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Filter Tabs
  const [selectedArticleTab, setSelectedArticleTab] = useState<string>("all");
  const [selectedPlatformTab, setSelectedPlatformTab] = useState<"all" | "android" | "ios" | "windows">("all");

  const dynamicCategories = [
    { id: "all", labelFa: "همه مطالب", labelEn: "All" },
    ...Array.from(new Set(articles.map((a) => a.category as string))).map((catId: string) => {
      const match = articles.find((a) => a.category === catId);
      return {
        id: catId,
        labelFa: match?.categoryPersian || catId,
        labelEn: catId.charAt(0).toUpperCase() + catId.slice(1),
      };
    }),
  ].filter((v, i, self) => self.findIndex((t) => t.id === v.id) === i);

  const handleUpdateData = (newArticles: Article[], newDownloads: Download[]) => {
    setArticles(newArticles);
    setDownloads(newDownloads);
  };

  const handleLangToggle = () => {
    setIsEnglish(!isEnglish);
  };

  // Safe tracking active viewport element index to keep nav indicator in sync
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["finder", "articles", "downloads"];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNav(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter Articles
  const filteredArticles = articles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTab =
      selectedArticleTab === "all" || art.category === selectedArticleTab;

    return matchesSearch && matchesTab;
  });

  // Filter Downloads
  const filteredDownloads = downloads.filter((dl) => {
    const matchesSearch =
      dl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dl.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPlatform =
      selectedPlatformTab === "all" || dl.os === selectedPlatformTab;

    return matchesSearch && matchesPlatform;
  });

  const handleScrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark text-white bg-dot-matrix relative selection:bg-gold selection:text-black">
      {/* Decorative Top subtle linear lighting banner */}
      <div className="w-full h-[3px] bg-gradient-to-r from-terminal via-gold to-terminal-bright" />

      {/* Main Sticky Navbar navigation header */}
      <Navbar
        activeSection={activeNav}
        setActiveSection={setActiveNav}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isEnglish={isEnglish}
        onLangToggle={handleLangToggle}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* Section 1: Hero & Smart Finder block */}
        <section
          id="finder"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2 sm:pt-4 scroll-mt-24"
        >
          {/* Left panel: Smart Finder tool (5 of 12 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-stretch">
            <SmartFinder
              finderMethods={finderMethods}
              downloads={downloads}
              isEnglish={isEnglish}
              osOptions={osOptions}
              ispOptions={ispOptions}
              onDownloadRequest={(id) => {
                handleScrollToId("downloads");
                // Focus/high-light target card if necessary
              }}
            />
          </div>

          {/* Right panel: Brand information, CTA (7 of 12 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-right space-y-6" dir="rtl">
            
            {/* Live Green status signal */}
            <div className="flex items-center gap-2 justify-start select-none">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-bright opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-terminal"></span>
              </span>
              <span className="text-xs font-sans text-terminal tracking-wide font-medium text-glow-green">
                {isEnglish ? "Internet, for everyone or no one!" : "اینترنت، برای همه یا هیچ‌کس!"}
              </span>
            </div>

            {/* Main Brand Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-display text-glow-gold relative">
                {isEnglish ? "Vasl Shiam" : "وصل شیم"}
                <span className="text-gold font-sans text-3xl sm:text-4xl inline-block mr-2 font-light">
                  {isEnglish ? "Portal" : "زحل"}
                </span>
              </h1>
            </div>

            {/* Description Subtitle */}
            <p className="text-sm text-white/70 leading-relaxed font-sans max-w-xl text-justify">
              {isEnglish
                ? "Secure portal designed for censorship circumvention, bringing vetted methods, interactive tools, and local activist resources for complete information sovereignty."
                : "دسترسی به جدیدترین مقالات، آموزش‌ها و ابزارهای عبور از محدودیت‌ها. مسیرهای تایید شده برای جریان آزاد اطلاعات با رویکرد پایداری بلند‌مدت و امنیت جامعه دیجیتال."}
            </p>

            {/* Main CTA buttons matching the reference layout */}
            <div className="flex flex-wrap items-center gap-3 justify-start pt-2 select-none">
              {/* Primary - Download tools */}
              <button
                onClick={() => handleScrollToId("downloads")}
                className="px-5 py-3 rounded-md bg-gold hover:bg-gold-hover text-bg-dark font-sans font-bold text-xs flex items-center gap-2 transition-all duration-300 shadow-md hover:shadow-gold/15 active:scale-95"
                id="cta-download-tools"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>{isEnglish ? "Download Tools" : "دانلود ابزارها"}</span>
              </button>

              {/* Secondary - View articles */}
              <button
                onClick={() => handleScrollToId("articles")}
                className="px-5 py-3 rounded-md border border-terminal/40 hover:border-terminal text-terminal hover:bg-terminal/5 font-sans font-semibold text-xs flex items-center gap-2 transition-all duration-300 active:scale-95"
                id="cta-view-articles"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isEnglish ? "View Articles" : "مشاهده مقالات"}</span>
              </button>
            </div>



          </div>
        </section>

        {/* Dynamic separator gradient line */}
        <hr className="border-t border-white/5" />

        {/* Section 2: Split columns - Left: Downloads, Right: Latest Articles & Tutorials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Downloads List (5 of 12 columns) */}
          <section
            id="downloads"
            className="lg:col-span-5 space-y-4 scroll-mt-24"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <DownloadIcon className="w-4 h-4 text-terminal" />
                <h2 className="text-base font-bold text-white font-sans mr-1">
                  {isEnglish ? "Downloads" : "دانلودها"}
                </h2>
              </div>

              {/* Platform Filter chips */}
              <div className="flex gap-1 text-[10px] font-mono select-none">
                {["all", "android", "windows"].map((plat) => (
                  <button
                    key={plat}
                    onClick={() => setSelectedPlatformTab(plat as any)}
                    className={`px-2 py-0.5 rounded transition-all capitalize border ${
                      selectedPlatformTab === plat
                        ? "text-terminal border-terminal/30 bg-terminal/10"
                        : "text-white/40 border-transparent hover:border-white/10 hover:text-white"
                    }`}
                  >
                    {plat === "all" ? (isEnglish ? "All" : "همه") : plat}
                  </button>
                ))}
              </div>
            </div>

            {/* List block */}
            <div className="space-y-3.5">
              {filteredDownloads.length > 0 ? (
                filteredDownloads.map((dl) => (
                  <DownloadCard
                    key={dl.id}
                    download={dl}
                    isEnglish={isEnglish}
                    onDownloadInit={(id) => {
                      console.log(`Downloading tool: ${id}`);
                    }}
                  />
                ))
              ) : (
                <div className="p-8 text-center text-white/40 rounded border border-white/5 border-dashed text-xs">
                  {isEnglish ? "No matching download items found." : "درگاهی متناسب با جستجو یافت نشد."}
                </div>
              )}
            </div>
          </section>

          {/* RIGHT COLUMN: Latest Articles & Tutorials (7 of 12 columns) */}
          <section
            id="articles"
            className="lg:col-span-7 space-y-4 scroll-mt-24 text-right"
            dir="rtl"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4.5 h-4.5 text-gold" />
                <h2 className="text-base font-bold text-white font-sans mr-1">
                  {isEnglish ? "Latest Articles & Tutorials" : "آخرین مقالات و آموزش‌ها"}
                </h2>
              </div>

              {/* Category Filter chips */}
              <div className="flex gap-1 text-[10px] font-mono select-none">
                {dynamicCategories.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedArticleTab(tab.id)}
                    className={`px-2 py-0.5 rounded transition-all border ${
                      selectedArticleTab === tab.id
                        ? "text-gold border-gold/30 bg-gold/10"
                        : "text-white/40 border-transparent hover:border-white/10 hover:text-white"
                    }`}
                  >
                    {isEnglish ? tab.labelEn : tab.labelFa}
                  </button>
                ))}
              </div>
            </div>

            {/* Main grid / stack of Articles */}
            <div className="space-y-4">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    isEnglish={isEnglish}
                    onOpen={(selected) => setSelectedArticle(selected)}
                  />
                ))
              ) : (
                <div className="p-12 text-center text-white/40 rounded border border-white/5 border-dashed text-xs font-sans">
                  {isEnglish ? "No articles match the current filters." : "هیچ مقاله‌ای یافت نشد، فیلترها را بررسی کنید."}
                </div>
              )}
            </div>
          </section>

        </div>

      </main>

      {/* FOOTER SECTION matching the layout */}
      <footer className="border-t border-white/5 bg-bg-dark/40 py-10 mt-16 select-none bg-black/20 text-xs text-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left footer links: Manifesto / Protocol / Privacy */}
          <div className="flex items-center gap-6 text-[11px] font-mono">
            <a
              href="#manifesto"
              className="hover:text-gold transition-colors underline decoration-white/10 underline-offset-4"
              onClick={(e) => {
                e.preventDefault();
                alert(isEnglish ? "Manifesto section incoming..." : "بخش بیانیه به زودی بارگذاری می‌شود.");
              }}
            >
              Manifesto
            </a>
            <a
              href="#protocol"
              className="hover:text-gold transition-colors underline decoration-white/10 underline-offset-4"
              onClick={(e) => {
                e.preventDefault();
                alert(isEnglish ? "Protocol details..." : "پروتکل مقاومت به صورت P2P تنظیم شده است.");
              }}
            >
              Protocol
            </a>
            <a
              href="#privacy"
              className="hover:text-gold transition-colors underline decoration-white/10 underline-offset-4"
              onClick={(e) => {
                e.preventDefault();
                alert("Privacy Shield: Zero tracking system. Content distributed via GITHUB static.");
              }}
            >
              Privacy
            </a>
          </div>

          {/* Right footer legal: Digital Resistance Network 1405 % and Farsi motto */}
          <div className="text-center md:text-right space-y-1.5 font-sans">
            <div className="flex items-center justify-center md:justify-end gap-1.5 uppercase font-mono text-[10px] tracking-wider text-white/50">
              <Shield className="w-3.5 h-3.5 text-gold" />
              <span>DIGITAL RESISTANCE NETWORK 1405 ©</span>
            </div>
            <div className="text-terminal text-[11px] flex items-center justify-center md:justify-end gap-1.5 leading-none">
              <Heart className="w-3 h-3 text-terminal fill-terminal" />
              <span>زن زندگی آزادی | پاینده ایران</span>
            </div>
          </div>

        </div>
      </footer>



      {/* Immersive Article modal reader Overlay */}
      <AnimatePresence>
        {selectedArticle && (
          <ArticleReader
            article={selectedArticle}
            isEnglish={isEnglish}
            onClose={() => setSelectedArticle(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
