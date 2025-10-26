import { AxiosInstance } from 'axios';
import { ListMarketsRequest, ListMarketsResponse, Market } from '../types/markets';
import { Tag } from '../types/tags';
import { parseJsonArray, toNumberArray } from '../util/normalize';
import { buildOffsetParams } from '../util/pagination';
import { ListMarketsRequestSchema, ListMarketsResponseSchema, MarketSchema } from '../z/markets';
import { TagSchema } from '../z/tags';

export class MarketsClient {
  constructor(private readonly http: AxiosInstance) {}

  /**
   * List all markets with optional filtering
   * @param params - Query parameters for filtering markets
   * @returns Promise<ListMarketsResponse> - List of markets
   */
  async list(params?: ListMarketsRequest): Promise<ListMarketsResponse> {
    const validatedParams = params ? ListMarketsRequestSchema.parse(params) : {};
    const queryParams = buildOffsetParams(validatedParams);
    try {
      const response = await this.http.get('/markets', { params: queryParams });
      const validatedData = ListMarketsResponseSchema.parse(response.data);

      // Normalize JSON-encoded arrays in market data
      const normalizedData = {
        ...validatedData,
        data: validatedData.data.map((market) => this.normalizeMarket(market)),
      };

      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to list markets: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a market by its ID
   * @param id - Market ID
   * @returns Promise<Market> - Market data
   */
  async getById(id: string): Promise<Market> {
    try {
      const response = await this.http.get(`/markets/${id}`);
      const validatedData = MarketSchema.parse(response.data);
      const normalizedData = this.normalizeMarket(validatedData);

      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get market by ID ${id}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get tags for a market
   * @param marketId - Market ID
   * @returns Promise<Tag[]> - Market tags
   */
  async getTags(marketId: string): Promise<Tag[]> {
    try {
      const response = await this.http.get(`/markets/${marketId}/tags`);
      const validatedData = TagSchema.array().parse(response.data);

      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get tags for market ${marketId}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a market by its slug
   * @param slug - Market slug
   * @returns Promise<Market> - Market data
   */
  async getBySlug(slug: string): Promise<Market> {
    try {
      const response = await this.http.get(`/markets/slug/${slug}`);
      const validatedData = MarketSchema.parse(response.data);
      const normalizedData = this.normalizeMarket(validatedData);

      return normalizedData;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to get market by slug ${slug}: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * Normalize market data by parsing JSON-encoded arrays
   * @param market - Raw market data
   * @returns Market - Normalized market data
   */
  private normalizeMarket(market: Record<string, unknown>): Market {
    return {
      ...market,
      outcomes:
        parseJsonArray<string>(market.outcomes as string) ?? (market.outcomes as string | null),
      outcomePrices:
        toNumberArray(market.outcomePrices as string) ?? (market.outcomePrices as string | null),
      clobTokenIds:
        parseJsonArray<string>(market.clobTokenIds as string) ??
        (market.clobTokenIds as string | null),
    } as Market;
  }
}
