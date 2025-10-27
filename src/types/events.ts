/**
 * Events endpoint types for Polymarket Gamma API
 */

import type { Chat, ImageOptimization, Category, Collection, Template, EventCreator } from './common.js';
import type { Market } from './markets.js';
import type { Series } from './series.js';
import type { Tag } from './tags.js';

export interface ListEventsParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  id?: number[];
  slug?: string[];
  tag_id?: number;
  exclude_tag_id?: number[];
  related_tags?: boolean;
  featured?: boolean;
  cyom?: boolean;
  include_chat?: boolean;
  include_template?: boolean;
  recurrence?: string;
  closed?: boolean;
  start_date_min?: string;
  start_date_max?: string;
  end_date_min?: string;
  end_date_max?: string;
}

export interface GetEventByIdParams {
  id: number;
  include_chat?: boolean;
  include_template?: boolean;
}

export interface GetEventBySlugParams {
  slug: string;
  include_chat?: boolean;
  include_template?: boolean;
}

export interface GetEventTagsParams {
  id: number;
}

/**
 * Represents a single event on Polymarket.  Events can have many
 * associated markets, tags, categories and additional metadata.  Most
 * fields are optional because not all events supply every piece of
 * information.
 */
export interface Event {
  id: string;
  ticker?: string | null | undefined;
  slug?: string | null | undefined;
  title?: string | null | undefined;
  subtitle?: string | null | undefined;
  description?: string | null | undefined;
  resolutionSource?: string | null | undefined;
  startDate?: string | null | undefined;
  creationDate?: string | null | undefined;
  endDate?: string | null | undefined;
  image?: string | null | undefined;
  icon?: string | null | undefined;
  active?: boolean | null | undefined;
  closed?: boolean | null | undefined;
  archived?: boolean | null | undefined;
  new?: boolean | null | undefined;
  featured?: boolean | null | undefined;
  restricted?: boolean | null | undefined;
  liquidity?: number | null | undefined;
  volume?: number | null | undefined;
  openInterest?: number | null | undefined;
  sortBy?: string | null | undefined;
  category?: string | null | undefined;
  subcategory?: string | null | undefined;
  isTemplate?: boolean | null | undefined;
  templateVariables?: string | null | undefined;
  published_at?: string | null | undefined;
  createdBy?: string | null | undefined;
  updatedBy?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  commentsEnabled?: boolean | null | undefined;
  competitive?: number | null | undefined;
  volume24hr?: number | null | undefined;
  volume1wk?: number | null | undefined;
  volume1mo?: number | null | undefined;
  volume1yr?: number | null | undefined;
  featuredImage?: string | null | undefined;
  disqusThread?: string | null | undefined;
  parentEvent?: string | null | undefined;
  enableOrderBook?: boolean | null | undefined;
  liquidityAmm?: number | null | undefined;
  liquidityClob?: number | null | undefined;
  negRisk?: boolean | null | undefined;
  negRiskMarketID?: string | null | undefined;
  negRiskFeeBips?: number | null | undefined;
  commentCount?: number | null | undefined;
  imageOptimized?: ImageOptimization | undefined;
  iconOptimized?: ImageOptimization | undefined;
  featuredImageOptimized?: ImageOptimization | undefined;
  subEvents?: string[] | null | undefined;
  markets?: Market[] | undefined;
  series?: Series[] | undefined;
  categories?: Category[] | undefined;
  collections?: Collection[] | undefined;
  tags?: Tag[] | undefined;
  cyom?: boolean | null | undefined;
  closedTime?: string | null | undefined;
  showAllOutcomes?: boolean | null | undefined;
  showMarketImages?: boolean | null | undefined;
  automaticallyResolved?: boolean | null | undefined;
  enableNegRisk?: boolean | null | undefined;
  automaticallyActive?: boolean | null | undefined;
  eventDate?: string | null | undefined;
  startTime?: string | null | undefined;
  eventWeek?: number | null | undefined;
  seriesSlug?: string | null | undefined;
  score?: string | null | undefined;
  elapsed?: string | null | undefined;
  period?: string | null | undefined;
  live?: boolean | null | undefined;
  ended?: boolean | null | undefined;
  finishedTimestamp?: string | null | undefined;
  gmpChartMode?: string | null | undefined;
  eventCreators?: EventCreator[] | undefined;
  tweetCount?: number | null | undefined;
  chats?: Chat[] | undefined;
  featuredOrder?: number | null | undefined;
  estimateValue?: boolean | null | undefined;
  cantEstimate?: boolean | null | undefined;
  estimatedValue?: string | null | undefined;
  templates?: Template[] | undefined;
  spreadsMainLine?: number | null | undefined;
  totalsMainLine?: number | null | undefined;
  carouselMap?: string | null | undefined;
  pendingDeployment?: boolean | null | undefined;
  deploying?: boolean | null | undefined;
  deployingTimestamp?: string | null | undefined;
  scheduledDeploymentTimestamp?: string | null | undefined;
  gameStatus?: string | null | undefined;
}
