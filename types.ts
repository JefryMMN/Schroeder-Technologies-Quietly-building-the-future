
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface CommerceSolution {
  id: string;
  title: string;
  provider: string; 
  tagline: string;
  description: string;
  fullStory: string;
  benefit: string;
  metrics: string;
  category: string;
  timestamp: number;
  tags: string[];
  complexity: string; // e.g., "Simplified"
  publisherLogo?: string;
  readTime?: string; // Repurposed for deploy speed/complexity
}

/**
 * Paper interface used by archival components, legacy modules, and submission forms.
 * Designed to be compatible with both the commerce platform data and historical archive structures.
 */
export interface Paper {
  id: string;
  title: string;
  publisher?: string;
  authors?: string[];
  abstract?: string;
  abstractPreview?: string;
  publicationDate?: string;
  category?: string;
  doi?: string;
  whyMatters?: string;
  upvotes?: number;
  timestamp: number;
  aiInsights?: string[];
  publisherLogo?: string;
  fileUrl?: string;
  readTime?: string;
  // CommerceSolution compatibility fields
  description?: string;
  provider?: string;
  tagline?: string;
  fullStory?: string;
  benefit?: string;
  metrics?: string;
  tags?: string[];
  complexity?: string;
}

export interface JournalArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  content: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 
  | { type: 'home' }
  | { type: 'solution', solution: CommerceSolution }
  | { type: 'info', pageId: string };
