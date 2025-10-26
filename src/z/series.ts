import { z } from 'zod';

/**
 * Series endpoint Zod schemas for Polymarket Gamma API
 */

export const ImageOptimizationSchema = z.object({
  id: z.string(),
  url: z.string(),
  width: z.number(),
  height: z.number(),
  format: z.string(),
  quality: z.number(),
});

export const ListSeriesRequestSchema = z.object({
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

export const SeriesSchema = z.object({
  id: z.string(),
  ticker: z.string().nullable(),
  slug: z.string().nullable(),
  title: z.string().nullable(),
  subtitle: z.string().nullable(),
  collectionType: z.string().nullable(),
  description: z.string().nullable(),
  tags: z.string().nullable(),
  image: z.string().nullable(),
  icon: z.string().nullable(),
  headerImage: z.string().nullable(),
  layout: z.string().nullable(),
  active: z.boolean().nullable(),
  closed: z.boolean().nullable(),
  archived: z.boolean().nullable(),
  new: z.boolean().nullable(),
  featured: z.boolean().nullable(),
  restricted: z.boolean().nullable(),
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
});

export const ListSeriesResponseSchema = z.object({
  data: z.array(SeriesSchema),
});

export const GetSeriesByIdRequestSchema = z.object({
  id: z.number(),
  include_template: z.boolean().optional(),
});

export const GetSeriesByIdResponseSchema = z.object({
  data: SeriesSchema,
});
