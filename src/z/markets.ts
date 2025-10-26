import { z } from 'zod';
import { TagSchema } from './tags.js';

/**
 * Markets endpoint Zod schemas for Polymarket Gamma API
 */

export const ImageOptimizationSchema = z.object({
  id: z.string(),
  url: z.string(),
  width: z.number(),
  height: z.number(),
  format: z.string(),
  quality: z.number(),
});

export const ChatSchema = z.object({
  id: z.string(),
  channelId: z.string().nullable(),
  channelName: z.string().nullable(),
  channelImage: z.string().nullable(),
  live: z.boolean().nullable(),
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
});

export const ListMarketsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  order: z.string().optional(),
  ascending: z.boolean().optional(),
  active: z.boolean().optional(),
  closed: z.boolean().optional(),
  archived: z.boolean().optional(),
  new: z.boolean().optional(),
  featured: z.boolean().optional(),
  restricted: z.boolean().optional(),
  isTemplate: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  publishedAt: z.string().optional(),
  createdBy: z.string().optional(),
  updatedBy: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  commentsEnabled: z.boolean().optional(),
});

export const MarketSchema = z.object({
  id: z.string(),
  ticker: z.string().nullable(),
  slug: z.string().nullable(),
  title: z.string().nullable(),
  subtitle: z.string().nullable(),
  description: z.string().nullable(),
  resolutionSource: z.string().nullable(),
  startDate: z.string().nullable(),
  creationDate: z.string().nullable(),
  endDate: z.string().nullable(),
  image: z.string().nullable(),
  icon: z.string().nullable(),
  headerImage: z.string().nullable(),
  active: z.boolean().nullable(),
  closed: z.boolean().nullable(),
  archived: z.boolean().nullable(),
  new: z.boolean().nullable(),
  featured: z.boolean().nullable(),
  restricted: z.boolean().nullable(),
  liquidity: z.number().nullable(),
  volume: z.number().nullable(),
  openInterest: z.number().nullable(),
  sortBy: z.string().nullable(),
  category: z.string().nullable(),
  subcategory: z.string().nullable(),
  isTemplate: z.boolean().nullable(),
  templateVariables: z.string().nullable(),
  publishedAt: z.string().nullable(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
  commentsEnabled: z.boolean().nullable(),
  imageOptimized: ImageOptimizationSchema.nullable(),
  iconOptimized: ImageOptimizationSchema.nullable(),
  headerImageOptimized: ImageOptimizationSchema.nullable(),
  tags: z.array(TagSchema),
  commentCount: z.number().nullable(),
  chats: z.array(ChatSchema),
  outcomes: z.string().nullable(), // JSON-encoded array
  outcomePrices: z.string().nullable(), // JSON-encoded array
  clobTokenIds: z.string().nullable(), // JSON-encoded array
});

export const ListMarketsResponseSchema = z.object({
  data: z.array(MarketSchema),
});

export const GetMarketByIdRequestSchema = z.object({
  id: z.number(),
  include_chat: z.boolean().optional(),
  include_template: z.boolean().optional(),
});

export const GetMarketByIdResponseSchema = z.object({
  data: MarketSchema,
});

export const GetMarketTagsRequestSchema = z.object({
  id: z.number(),
});

export const GetMarketTagsResponseSchema = z.object({
  data: z.array(TagSchema),
});

export const GetMarketBySlugRequestSchema = z.object({
  slug: z.string(),
  include_chat: z.boolean().optional(),
  include_template: z.boolean().optional(),
});

export const GetMarketBySlugResponseSchema = z.object({
  data: MarketSchema,
});
