/**
 * Markets endpoint types for Polymarket Gamma API
 */

import type { Category, ImageOptimization } from './common.js';
import type { Event } from './events.js';
import type { Tag } from './tags.js';

export type { Tag };

export interface ListMarketsParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  id?: number[];
  slug?: string[];
  clob_token_ids?: string[];
  condition_ids?: string[];
  market_maker_address?: string[];
  liquidity_num_min?: number;
  liquidity_num_max?: number;
  volume_num_min?: number;
  volume_num_max?: number;
  start_date_min?: string;
  start_date_max?: string;
  end_date_min?: string;
  end_date_max?: string;
  tag_id?: number;
  related_tags?: boolean;
  cyom?: boolean;
  uma_resolution_status?: string;
  game_id?: string;
  sports_market_types?: string[];
  rewards_min_size?: number;
  question_ids?: string[];
  include_tag?: boolean;
  closed?: boolean;
}

export interface GetMarketByIdParams {
  id: number;
  include_tag?: boolean;
}

export interface GetMarketBySlugParams {
  slug: string;
  include_tag?: boolean;
}

export interface GetMarketTagsParams {
  id: number;
}

/**
 * Request body used to filter markets when calling excluded POST
 * endpoints.  Included here for completeness; the Gamma API exposes
 * only GET endpoints to public users.
 */
export interface MarketsInformationBody {
  id?: number[];
  slug?: string[];
  closed?: boolean | null;
  clobTokenIds?: string[];
  conditionIds?: string[];
  marketMakerAddress?: string[];
  liquidityNumMin?: number | null;
  liquidityNumMax?: number | null;
  volumeNumMin?: number | null;
  volumeNumMax?: number | null;
  startDateMin?: string | null;
  startDateMax?: string | null;
  endDateMin?: string | null;
  endDateMax?: string | null;
  relatedTags?: boolean | null;
  tagId?: number | null;
  cyom?: boolean | null;
  umaResolutionStatus?: string | null;
  gameId?: string | null;
  sportsMarketTypes?: string[];
  rewardsMinSize?: number | null;
  questionIds?: string[];
  includeTags?: boolean | null;
}

/**
 * Represents a market on Polymarket.  Markets are the primary trading
 * instruments and include a large number of optional attributes.
 */
export interface Market {
  id: string;
  question?: string | null;
  conditionId: string;
  slug?: string | null;
  twitterCardImage?: string | null;
  resolutionSource?: string | null;
  endDate?: string | null;
  category?: string | null;
  ammType?: string | null;
  liquidity?: string | null;
  sponsorName?: string | null;
  sponsorImage?: string | null;
  startDate?: string | null;
  xAxisValue?: string | null;
  yAxisValue?: string | null;
  denominationToken?: string | null;
  fee?: string | null;
  image?: string | null;
  icon?: string | null;
  lowerBound?: string | null;
  upperBound?: string | null;
  description?: string | null;
  outcomes?: string | null;
  outcomePrices?: string | null;
  volume?: string | null;
  active?: boolean | null;
  marketType?: string | null;
  formatType?: string | null;
  lowerBoundDate?: string | null;
  upperBoundDate?: string | null;
  closed?: boolean | null;
  marketMakerAddress: string;
  createdBy?: number | null;
  updatedBy?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  closedTime?: string | null;
  wideFormat?: boolean | null;
  new?: boolean | null;
  mailchimpTag?: string | null;
  featured?: boolean | null;
  archived?: boolean | null;
  resolvedBy?: string | null;
  restricted?: boolean | null;
  marketGroup?: number | null;
  groupItemTitle?: string | null;
  groupItemThreshold?: string | null;
  questionID?: string | null;
  umaEndDate?: string | null;
  enableOrderBook?: boolean | null;
  orderPriceMinTickSize?: number | null;
  orderMinSize?: number | null;
  umaResolutionStatus?: string | null;
  curationOrder?: number | null;
  volumeNum?: number | null;
  liquidityNum?: number | null;
  endDateIso?: string | null;
  startDateIso?: string | null;
  umaEndDateIso?: string | null;
  hasReviewedDates?: boolean | null;
  readyForCron?: boolean | null;
  commentsEnabled?: boolean | null;
  volume24hr?: number | null;
  volume1wk?: number | null;
  volume1mo?: number | null;
  volume1yr?: number | null;
  gameStartTime?: string | null;
  secondsDelay?: number | null;
  clobTokenIds?: string | null;
  disqusThread?: string | null;
  shortOutcomes?: string | null;
  teamAID?: string | null;
  teamBID?: string | null;
  umaBond?: string | null;
  umaReward?: string | null;
  fpmmLive?: boolean | null;
  volume24hrAmm?: number | null;
  volume1wkAmm?: number | null;
  volume1moAmm?: number | null;
  volume1yrAmm?: number | null;
  volume24hrClob?: number | null;
  volume1wkClob?: number | null;
  volume1moClob?: number | null;
  volume1yrClob?: number | null;
  volumeAmm?: number | null;
  volumeClob?: number | null;
  liquidityAmm?: number | null;
  liquidityClob?: number | null;
  makerBaseFee?: number | null;
  takerBaseFee?: number | null;
  customLiveness?: number | null;
  acceptingOrders?: boolean | null;
  notificationsEnabled?: boolean | null;
  score?: number | null;
  imageOptimized?: ImageOptimization;
  iconOptimized?: ImageOptimization;
  events?: Event[];
  categories?: Category[];
  tags?: Tag[];
  creator?: string | null;
  ready?: boolean | null;
  funded?: boolean | null;
  pastSlugs?: string | null;
  readyTimestamp?: string | null;
  fundedTimestamp?: string | null;
  acceptingOrdersTimestamp?: string | null;
  competitive?: number | null;
  rewardsMinSize?: number | null;
  rewardsMaxSpread?: number | null;
  spread?: number | null;
  automaticallyResolved?: boolean | null;
  oneDayPriceChange?: number | null;
  oneHourPriceChange?: number | null;
  oneWeekPriceChange?: number | null;
  oneMonthPriceChange?: number | null;
  oneYearPriceChange?: number | null;
  lastTradePrice?: number | null;
  bestBid?: number | null;
  bestAsk?: number | null;
  automaticallyActive?: boolean | null;
  clearBookOnStart?: boolean | null;
  chartColor?: string | null;
  seriesColor?: string | null;
  showGmpSeries?: boolean | null;
  showGmpOutcome?: boolean | null;
  manualActivation?: boolean | null;
  negRiskOther?: boolean | null;
  gameId?: string | null;
  groupItemRange?: string | null;
  sportsMarketType?: string | null;
  line?: number | null;
  umaResolutionStatuses?: string | null;
  pendingDeployment?: boolean | null;
  deploying?: boolean | null;
  deployingTimestamp?: string | null;
  scheduledDeploymentTimestamp?: string | null;
  rfqEnabled?: boolean | null;
  eventStartTime?: string | null;
  /**
   * Additional custom properties not explicitly defined in the specification.
   * Using an index signature here allows forward compatibility with
   * schema extensions while still providing type safety on known fields.
   */
  [prop: string]: unknown;
}
