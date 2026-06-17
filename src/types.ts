/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Article {
  id: string;
  title: string;
  category: "tutorial" | "article" | "announcement";
  categoryPersian: string;
  readTime: number; // in minutes
  date: string; // Persian date (e.g., ۱۴۰۵/۰۳/۲۷)
  summary: string;
  content: string; // Paragraphs separated by \n or simple markdown
  imageUrl: string;
  tags: string[];
}

export interface Download {
  id: string;
  title: string;
  titlePersian: string;
  version: string;
  os: "android" | "ios" | "windows" | "macos" | "all";
  fileSize: string;
  downloadUrl: string;
  updatedAt: string; // Persian text (e.g., دیروز, ۳ روز پیش)
  description: string;
}

export interface FinderMethod {
  id: string;
  title: string;
  os: string; // "android" | "ios" | "windows" | "macos" | "all"
  isp: string; // "irancell_hamrah" | "rightel" | "adsl" | "all"
  recommendedTool: string;
  description: string;
  steps: string[];
  downloadId?: string; // Links to a download entity
}

export interface OSOption {
  value: string;
  labelFa: string;
  labelEn: string;
}

export interface ISPOption {
  value: string;
  labelFa: string;
  labelEn: string;
}

