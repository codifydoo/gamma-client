/**
 * Common types shared across multiple API domains
 */

import type { Event } from './events.js';

/**
 * Detailed information about an image and its optimized variant.  Used to
 * represent images associated with markets, events, categories and other
 * entities.  Each property is optional and may be `null` when an
 * optimized asset is not yet available.
 */
export interface ImageOptimization {
  id: string;
  imageUrlSource?: string | null | undefined;
  imageUrlOptimized?: string | null | undefined;
  imageSizeKbSource?: number | null | undefined;
  imageSizeKbOptimized?: number | null | undefined;
  imageOptimizedComplete?: boolean | null | undefined;
  imageOptimizedLastUpdated?: string | null | undefined;
  relID?: number | null | undefined;
  field?: string | null | undefined;
  relname?: string | null | undefined;
}

/**
 * A category groups markets and events under a higher level
 * classification (e.g. sports, politics).  Categories may be nested
 * via the `parentCategory` field.
 */
export interface Category {
  id: string;
  label?: string | null | undefined;
  parentCategory?: string | null | undefined;
  slug?: string | null | undefined;
  publishedAt?: string | null | undefined;
  createdBy?: string | null | undefined;
  updatedBy?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
}

/**
 * Creator information attached to an event.  Only present when
 * requesting event creators via excluded endpoints.
 */
export interface EventCreator {
  id: string;
  creatorName?: string | null | undefined;
  creatorHandle?: string | null | undefined;
  creatorUrl?: string | null | undefined;
  creatorImage?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
}

/**
 * A collection groups together markets under a curated theme.  Collections
 * can be featured and include their own imagery and layout information.
 */
export interface Collection {
  id: string;
  ticker?: string | null | undefined;
  slug?: string | null | undefined;
  title?: string | null | undefined;
  subtitle?: string | null | undefined;
  collectionType?: string | null | undefined;
  description?: string | null | undefined;
  tags?: string | null | undefined;
  image?: string | null | undefined;
  icon?: string | null | undefined;
  headerImage?: string | null | undefined;
  layout?: string | null | undefined;
  active?: boolean | null | undefined;
  closed?: boolean | null | undefined;
  archived?: boolean | null | undefined;
  new?: boolean | null | undefined;
  featured?: boolean | null | undefined;
  restricted?: boolean | null | undefined;
  isTemplate?: boolean | null | undefined;
  templateVariables?: string | null | undefined;
  publishedAt?: string | null | undefined;
  createdBy?: string | null | undefined;
  updatedBy?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  commentsEnabled?: boolean | null | undefined;
  imageOptimized?: ImageOptimization | undefined;
  iconOptimized?: ImageOptimization | undefined;
  headerImageOptimized?: ImageOptimization | undefined;
}

/**
 * Template metadata used to seed new events or markets.  Templates
 * define how a market should be displayed and resolved.
 */
export interface Template {
  id: string;
  eventTitle?: string | null | undefined;
  eventSlug?: string | null | undefined;
  eventImage?: string | null | undefined;
  marketTitle?: string | null | undefined;
  description?: string | null | undefined;
  resolutionSource?: string | null | undefined;
  negRisk?: boolean | null | undefined;
  sortBy?: string | null | undefined;
  showMarketImages?: boolean | null | undefined;
  seriesSlug?: string | null | undefined;
  outcomes?: string | null | undefined;
}

/**
 * Pagination information returned alongside paginated lists.  Indicates
 * whether more results are available and the total number of results.
 */
export interface Pagination {
  hasMore: boolean;
  totalResults: number;
}

/**
 * Wrapper object for paginated event responses from excluded endpoints.
 */
export interface EventsPagination {
  data: Event[];
  pagination: Pagination;
}

/**
 * Simple object wrapping a count value.  Used by endpoints that return
 * only a numeric count.
 */
export interface Count {
  count: number;
}

/**
 * Tweet count associated with an event.  Returned by excluded endpoints.
 */
export interface EventTweetCount {
  tweetCount: number;
}

/**
 * Chat metadata attached to events or series.  Contains basic
 * information about a live chat channel.
 */
export interface Chat {
  id: string;
  channelId?: string | null | undefined;
  channelName?: string | null | undefined;
  channelImage?: string | null | undefined;
  live?: boolean | null | undefined;
  startTime?: string | null | undefined;
  endTime?: string | null | undefined;
}
