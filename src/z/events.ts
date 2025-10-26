import { z } from 'zod';
import { TagSchema } from './tags.js';

/**
 * Events endpoint Zod schemas for Polymarket Gamma API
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

export const ListEventsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  active: z.boolean().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const EventSchema = z.object({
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
  commentCount: z.number().nullable(),
  chats: z.array(ChatSchema),
});

export const ListEventsResponseSchema = z.object({
  data: z.array(EventSchema),
});

export const GetEventByIdRequestSchema = z.object({
  id: z.number(),
  include_chat: z.boolean().optional(),
  include_template: z.boolean().optional(),
});

export const GetEventTagsRequestSchema = z.object({
  eventId: z.string(),
});

export const GetEventBySlugRequestSchema = z.object({
  slug: z.string(),
});
