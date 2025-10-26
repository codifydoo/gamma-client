/**
 * Search endpoint types for Polymarket Gamma API
 */

import type { Tag } from './tags.js';

export interface ImageOptimization {
  id: string;
  url: string;
  width: number;
  height: number;
  format: string;
  quality: number;
}

export interface Chat {
  id: string;
  channelId: string | null;
  channelName: string | null;
  channelImage: string | null;
  live: boolean | null;
  startTime: string | null;
  endTime: string | null;
}

export interface SearchRequest {
  q: string;
  limit?: number;
  offset?: number;
  types?: ('market' | 'event' | 'profile' | 'tag')[];
  category?: string;
  tags?: string[];
}

export interface SearchMarket {
  id: string;
  ticker: string | null;
  slug: string | null;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  resolutionSource: string | null;
  startDate: string | null;
  creationDate: string | null;
  endDate: string | null;
  image: string | null;
  icon: string | null;
  headerImage: string | null;
  active: boolean | null;
  closed: boolean | null;
  archived: boolean | null;
  new: boolean | null;
  featured: boolean | null;
  restricted: boolean | null;
  liquidity: number | null;
  volume: number | null;
  openInterest: number | null;
  sortBy: string | null;
  category: string | null;
  subcategory: string | null;
  isTemplate: boolean | null;
  templateVariables: string | null;
  published_at: string | null;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  commentsEnabled: boolean | null;
  imageOptimized: ImageOptimization | null;
  iconOptimized: ImageOptimization | null;
  headerImageOptimized: ImageOptimization | null;
  tags: Tag[];
  commentCount: number | null;
  chats: Chat[];
  event: unknown | null; // Will be Event when imported
  series: unknown | null; // Will be Series when imported
  template: unknown | null; // Will be Template when imported
}

export interface SearchEvent {
  id: string;
  ticker: string | null;
  slug: string | null;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  resolutionSource: string | null;
  startDate: string | null;
  creationDate: string | null;
  endDate: string | null;
  image: string | null;
  icon: string | null;
  headerImage: string | null;
  active: boolean | null;
  closed: boolean | null;
  archived: boolean | null;
  new: boolean | null;
  featured: boolean | null;
  restricted: boolean | null;
  liquidity: number | null;
  volume: number | null;
  openInterest: number | null;
  sortBy: string | null;
  category: string | null;
  subcategory: string | null;
  isTemplate: boolean | null;
  templateVariables: string | null;
  published_at: string | null;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  commentsEnabled: boolean | null;
  imageOptimized: ImageOptimization | null;
  iconOptimized: ImageOptimization | null;
  headerImageOptimized: ImageOptimization | null;
  tags: Tag[];
  commentCount: number | null;
  chats: Chat[];
}

export interface SearchProfile {
  id: string;
  name: string | null;
  user: number | null;
  referral: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  createdAt: string | null;
  updatedAt: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  walletActivated: boolean | null;
  pseudonym: string | null;
  displayUsernamePublic: boolean | null;
  profileImage: string | null;
  bio: string | null;
  proxyWallet: string | null;
  profileImageOptimized: ImageOptimization;
  isCloseOnly: boolean | null;
  isCertReq: boolean | null;
  certReqDate: string | null;
}

export interface SearchTag {
  id: string;
  label: string;
  slug: string;
  event_count: number;
}

export type SearchResult = SearchMarket | SearchEvent | SearchProfile | SearchTag;

export interface SearchResponse {
  data: SearchResult[];
  pagination: {
    hasMore: boolean;
    totalResults: number;
  };
}
