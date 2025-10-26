/**
 * Markets endpoint types for Polymarket Gamma API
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

export interface ListMarketsRequest {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  active?: boolean;
  closed?: boolean;
  archived?: boolean;
  new?: boolean;
  featured?: boolean;
  restricted?: boolean;
  isTemplate?: boolean;
  tags?: string[];
  publishedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  createdAt?: string;
  updatedAt?: string;
  commentsEnabled?: boolean;
}

export interface Market {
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
  publishedAt: string | null;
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
  outcomes: string | null; // JSON-encoded array
  outcomePrices: string | null; // JSON-encoded array
  clobTokenIds: string | null; // JSON-encoded array
}

export interface ListMarketsResponse {
  data: Market[];
}

export interface GetMarketByIdRequest {
  id: number;
  include_chat?: boolean;
  include_template?: boolean;
}

export interface GetMarketByIdResponse {
  data: Market;
}

export interface GetMarketTagsRequest {
  id: number;
}

export interface GetMarketTagsResponse {
  data: Tag[];
}

export interface GetMarketBySlugRequest {
  slug: string;
  include_chat?: boolean;
  include_template?: boolean;
}

export interface GetMarketBySlugResponse {
  data: Market;
}
