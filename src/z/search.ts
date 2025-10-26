import { z } from 'zod';
import { TagSchema } from './tags.js';

/**
 * Search endpoint Zod schemas for Polymarket Gamma API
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

export const SearchRequestSchema = z.object({
  q: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
  types: z.array(z.enum(['market', 'event', 'profile', 'tag'])).optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const SearchMarketSchema = z.object({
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
  published_at: z.string().nullable(),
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
  event: z.unknown().nullable(),
  series: z.unknown().nullable(),
  template: z.unknown().nullable(),
});

export const SearchEventSchema = z.object({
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
  published_at: z.string().nullable(),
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
});

export const SearchProfileSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  user: z.number().nullable(),
  referral: z.string().nullable(),
  createdBy: z.number().nullable(),
  updatedBy: z.number().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
  utmSource: z.string().nullable(),
  utmMedium: z.string().nullable(),
  utmCampaign: z.string().nullable(),
  utmContent: z.string().nullable(),
  utmTerm: z.string().nullable(),
  walletActivated: z.boolean().nullable(),
  pseudonym: z.string().nullable(),
  displayUsernamePublic: z.boolean().nullable(),
  profileImage: z.string().nullable(),
  bio: z.string().nullable(),
  proxyWallet: z.string().nullable(),
  profileImageOptimized: ImageOptimizationSchema,
  isCloseOnly: z.boolean().nullable(),
  isCertReq: z.boolean().nullable(),
  certReqDate: z.string().nullable(),
});

export const SearchTagSchema = z.object({
  id: z.string(),
  label: z.string(),
  slug: z.string(),
  event_count: z.number(),
});

export const SearchResultSchema = z.union([
  SearchMarketSchema,
  SearchEventSchema,
  SearchProfileSchema,
  SearchTagSchema,
]);

export const SearchResponseSchema = z.object({
  data: z.array(SearchResultSchema),
  pagination: z.object({
    hasMore: z.boolean(),
    totalResults: z.number(),
  }),
});
