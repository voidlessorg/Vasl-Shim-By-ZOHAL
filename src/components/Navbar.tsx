/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, Globe, Shield, Terminal } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onLangToggle: () => void;
  isEnglish: boolean;
}

export default function Navbar({
  activeSection,
  setActiveSection,
  onSearchChange,
  searchQuery,
  onLangToggle,
  isEnglish,
}: NavbarProps) {
  const [showSearch, setShowSearch] = useState(false);

  const navItems = isEnglish
    ? [
        { id: "downloads", label: "Downloads" },
        { id: "tutorials", label: "Tutorials" },
        { id: "articles", label: "Articles" },
        { id: "finder", label: "Finder" },
        { id: "methods", label: "Methods" },
      ]
    : [
        { id: "downloads", label: "دانلودها" },
        { id: "tutorials", label: "آموزش‌ها" },
        { id: "articles", label: "مقالات" },
        { id: "finder", label: "جستجوگر" },
        { id: "methods", label: "روش‌ها" },
      ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-dark/90 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Side: Interaction & Tools */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <button
            onClick={onLangToggle}
            className="flex items-center gap-1.5 p-1.5 text-xs font-mono rounded hover:bg-white/5 transition-colors border border-white/10 hover:border-gold/40 text-gold"
            title="Switch Language"
            id="lang-switcher-btn"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isEnglish ? "FA" : "EN"}</span>
          </button>

          {/* Search Button and Input */}
          <div className="relative flex items-center">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-1.5 rounded hover:bg-white/5 transition-all text-white/70 hover:text-white border border-transparent hover:border-white/10"
              id="search-toggle-btn"
            >
              <Search className="w-4 h-4" />
            </button>
            
            {(showSearch || searchQuery) && (
              <input
                type="text"
                placeholder={isEnglish ? "Search..." : "جستجو در مطالب..."}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                dir={isEnglish ? "ltr" : "rtl"}
                className={`absolute left-9 bg-bg-dark text-white text-xs border border-white/10 focus:border-gold rounded py-1 px-3 w-40 sm:w-56 focus:outline-none transition-all duration-300`}
                autoFocus
              />
            )}
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(item.id, e)}
                className={`relative px-1.5 py-1 transition-all duration-200 hover:text-white ${
                  isActive ? "text-terminal font-semibold font-display" : "text-white/60"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-terminal shadow-[0_0_8px_rgba(0,230,57,0.7)]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Side: Elegant brand logotype */}
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-sm font-bold tracking-widest text-glow-gold flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-gold shrink-0" />
              <span className="font-display text-white">ZOHAL</span>
              <span className="text-gold">\</span>
              <span className="font-display text-gold">VASLSHIM</span>
            </div>
            <div className="text-[9px] font-mono tracking-wider text-terminal opacity-80 uppercase leading-none font-medium flex items-center justify-end gap-1">
              <Terminal className="w-2.5 h-2.5" />
              <span>{isEnglish ? "Free Access Portal" : "پورتال دسترسی آزاد"}</span>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
