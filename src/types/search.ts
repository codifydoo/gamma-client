/**
 * Search endpoint types for Polymarket Gamma API
 */

import type { ImageOptimization } from './common.js';
import type { Event } from './events.js';

export interface PublicSearchParams {
  /**
   * The search string.  This parameter is required.
   */
  q: string;
  cache?: boolean;
  events_status?: string;
  limit_per_type?: number;
  page?: number;
  events_tag?: string[];
  keep_closed_markets?: number;
  sort?: string;
  ascending?: boolean;
  search_tags?: boolean;
  search_profiles?: boolean;
  recurrence?: string;
  exclude_tag_id?: number[];
  optimized?: boolean;
}

/**
 * Public profile object returned from profile endpoints.  Many fields
 * are optional and may be omitted when not supplied by the server.
 */
export interface Profile {
  id: string;
  name?: string | null | undefined;
  user?: number | null | undefined;
  referral?: string | null | undefined;
  createdBy?: number | null | undefined;
  updatedBy?: number | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  utmSource?: string | null | undefined;
  utmMedium?: string | null | undefined;
  utmCampaign?: string | null | undefined;
  utmContent?: string | null | undefined;
  utmTerm?: string | null | undefined;
  walletActivated?: boolean | null | undefined;
  pseudonym?: string | null | undefined;
  displayUsernamePublic?: boolean | null | undefined;
  profileImage?: string | null | undefined;
  bio?: string | null | undefined;
  proxyWallet?: string | null | undefined;
  profileImageOptimized?: ImageOptimization | undefined;
  isCloseOnly?: boolean | null | undefined;
  isCertReq?: boolean | null | undefined;
  certReqDate?: string | null | undefined;
}

/**
 * Tag object used in search results.  Includes an additional
 * `event_count` field indicating how many events use the tag.
 */
export interface SearchTag {
  id: string;
  label: string;
  slug: string;
  event_count: number;
}

/**
 * Search response encapsulating results across events, tags and profiles.
 */
export interface SearchRequest extends PublicSearchParams {}

export interface SearchResponse {
  events?: Event[] | null | undefined;
  tags?: SearchTag[] | null | undefined;
  profiles?: Profile[] | null | undefined;
  pagination: {
    hasMore: boolean;
    totalResults: number;
  };
}
