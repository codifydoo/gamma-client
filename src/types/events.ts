/**
 * Events endpoint types for Polymarket Gamma API
 */

import type { Chat } from './common.js';

// Import common types but don't re-export to avoid conflicts
// Users should import from './common.js' directly

export interface ListEventsRequest {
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

export interface Event {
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
  commentCount: number | null;
  chats: Chat[];
}

export interface ListEventsResponse {
  data: Event[];
}

export interface GetEventByIdRequest {
  id: number;
  include_chat?: boolean;
  include_template?: boolean;
}

export interface GetEventTagsRequest {
  eventId: string;
}

export interface GetEventBySlugRequest {
  slug: string;
}
