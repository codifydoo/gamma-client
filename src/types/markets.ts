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
  acceptingOrders?: boolean | null;
  acceptingOrdersTimestamp?: string | null;
  active?: boolean | null;
  ammType?: string | null;
  archived?: boolean | null;
  automaticallyActive?: boolean | null;
  automaticallyResolved?: boolean | null;
  bestAsk?: number | null;
  bestBid?: number | null;
  categories?: Category[];
  category?: string | null;
  chartColor?: string | null;
  clearBookOnStart?: boolean | null;
  clobTokenIds?: string | null;
  closed?: boolean | null;
  closedTime?: string | null;
  commentCount: number,
  commentsEnabled?: boolean | null;
  competitive?: number | null;
  conditionId: string;
  createdAt?: string | null;
  createdBy?: number | null;
  creator?: string | null;
  curationOrder?: number | null;
  customLiveness?: number | null;
  denominationToken?: string | null;
  deploying?: boolean | null;
  deployingTimestamp?: string | null;
  description?: string | null;
  disqusThread?: string | null;
  enableNegRisk: boolean,
  enableOrderBook?: boolean | null;
  endDate?: string | null;
  endDateIso?: string | null;
  eventStartTime?: string | null;
  events?: Event[];
  featured?: boolean | null;
  fee?: string | null;
  formatType?: string | null;
  fpmmLive?: boolean | null;
  funded?: boolean | null;
  fundedTimestamp?: string | null;
  gameId?: string | null;
  gameStartTime?: string | null;
  gmpChartMode: string,
  groupItemRange?: string | null;
  groupItemThreshold?: string | null;
  groupItemTitle?: string | null;
  hasReviewedDates?: boolean | null;
  icon?: string | null;
  iconOptimized?: ImageOptimization;
  id: string;
  image?: string | null;
  imageOptimized?: ImageOptimization;
  lastTradePrice?: number | null;
  line?: number | null;
  liquidity?: string | null;
  liquidityAmm?: number | null;
  liquidityClob?: number | null;
  liquidityNum?: number | null;
  lowerBound?: string | null;
  lowerBoundDate?: string | null;
  mailchimpTag?: string | null;
  makerBaseFee?: number | null;
  manualActivation?: boolean | null;
  marketGroup?: number | null;
  marketMakerAddress: string;
  marketType?: string | null;
  negRisk: boolean,
  negRiskAugmented: boolean,
  negRiskMarketID: string,
  negRiskOther?: boolean | null;
  new?: boolean | null;
  notificationsEnabled?: boolean | null;
  oneDayPriceChange?: number | null;
  oneHourPriceChange?: number | null;
  oneMonthPriceChange?: number | null;
  oneWeekPriceChange?: number | null;
  oneYearPriceChange?: number | null;
  orderMinSize?: number | null;
  orderPriceMinTickSize?: number | null;
  outcomePrices?: string | null;
  outcomes?: string | null;
  pastSlugs?: string | null;
  pendingDeployment?: boolean | null;
  question?: string | null;
  questionID?: string | null;
  ready?: boolean | null;
  readyForCron?: boolean | null;
  readyTimestamp?: string | null;
  resolutionSource?: string | null;
  resolvedBy?: string | null;
  restricted?: boolean | null;
  rewardsMaxSpread?: number | null;
  rewardsMinSize?: number | null;
  rfqEnabled?: boolean | null;
  scheduledDeploymentTimestamp?: string | null;
  score?: number | null;
  secondsDelay?: number | null;
  seriesColor?: string | null;
  shortOutcomes?: string | null;
  showAllOutcomes: boolean,
  showGmpOutcome?: boolean | null;
  showGmpSeries?: boolean | null;
  showMarketImages: boolean,
  slug?: string | null;
  sponsorImage?: string | null;
  sponsorName?: string | null;
  sportsMarketType?: string | null;
  spread?: number | null;
  startDate?: string | null;
  startDateIso?: string | null;
  tags?: Tag[];
  takerBaseFee?: number | null;
  teamAID?: string | null;
  teamBID?: string | null;
  twitterCardImage?: string | null;
  umaBond?: string | null;
  umaEndDate?: string | null;
  umaEndDateIso?: string | null;
  umaResolutionStatus?: string | null;
  umaResolutionStatuses?: string | null;
  umaReward?: string | null;
  updatedAt?: string | null;
  updatedBy?: number | null;
  upperBound?: string | null;
  upperBoundDate?: string | null;
  volume1mo?: number | null;
  volume1moAmm?: number | null;
  volume1moClob?: number | null;
  volume1wk?: number | null;
  volume1wkAmm?: number | null;
  volume1wkClob?: number | null;
  volume1yr?: number | null;
  volume1yrAmm?: number | null;
  volume1yrClob?: number | null;
  volume24hr?: number | null;
  volume24hrAmm?: number | null;
  volume24hrClob?: number | null;
  volume?: string | null;
  volumeAmm?: number | null;
  volumeClob?: number | null;
  volumeNum?: number | null;
  wideFormat?: boolean | null;
  xAxisValue?: string | null;
  yAxisValue?: string | null;



  /**
   * Additional custom properties not explicitly defined in the specification.
   * Using an index signature here allows forward compatibility with
   * schema extensions while still providing type safety on known fields.
   */
  [prop: string]: unknown;
}
