/**
 * Series endpoint types for Polymarket Gamma API
 */

import type { Category, Collection, Chat } from './common.js';
import type { Event } from './events.js';
import type { Tag } from './tags.js';

export interface ListSeriesParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  slug?: string[];
  categories_ids?: number[];
  categories_labels?: string[];
  closed?: boolean;
  include_chat?: boolean;
  recurrence?: string;
}

export interface GetSeriesByIdParams {
  id: number;
  include_chat?: boolean;
}

/**
 * A series groups multiple events and markets, often representing a
 * tournament or season.  Series share many fields with events but
 * include their own unique attributes.
 */
export interface Series {
  id: string;
  ticker?: string | null | undefined;
  slug?: string | null | undefined;
  title?: string | null | undefined;
  subtitle?: string | null | undefined;
  seriesType?: string | null | undefined;
  recurrence?: string | null | undefined;
  description?: string | null | undefined;
  image?: string | null | undefined;
  icon?: string | null | undefined;
  layout?: string | null | undefined;
  active?: boolean | null | undefined;
  closed?: boolean | null | undefined;
  archived?: boolean | null | undefined;
  new?: boolean | null | undefined;
  featured?: boolean | null | undefined;
  restricted?: boolean | null | undefined;
  isTemplate?: boolean | null | undefined;
  templateVariables?: boolean | null | undefined;
  publishedAt?: string | null | undefined;
  createdBy?: string | null | undefined;
  updatedBy?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  commentsEnabled?: boolean | null | undefined;
  competitive?: string | null | undefined;
  volume24hr?: number | null | undefined;
  volume?: number | null | undefined;
  liquidity?: number | null | undefined;
  startDate?: string | null | undefined;
  pythTokenID?: string | null | undefined;
  cgAssetName?: string | null | undefined;
  score?: number | null | undefined;
  events?: Event[] | undefined;
  collections?: Collection[] | undefined;
  categories?: Category[] | undefined;
  tags?: Tag[] | undefined;
  commentCount?: number | null | undefined;
  chats?: Chat[] | undefined;
}

/**
 * Summarized series information returned by excluded endpoints.  The
 * series summary includes only high level data such as title, slug and
 * aggregated event dates.
 */
export interface ListSeriesRequest extends ListSeriesParams {}

export interface ListSeriesResponse {
  data: Series[];
  total: number;
  limit: number;
  offset: number;
}
