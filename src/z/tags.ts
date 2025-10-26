import { z } from 'zod';

/**
 * Tags endpoint Zod schemas for Polymarket Gamma API
 */

export const ListTagsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  order: z.string().optional(),
  ascending: z.boolean().optional(),
  include_template: z.boolean().optional(),
  is_carousel: z.boolean().optional(),
});

export const TagSchema: z.ZodType<Tag> = z.lazy(() => z.object({
  id: z.string(),
  label: z.string().nullable(),
  slug: z.string().nullable(),
  forceShow: z.boolean().nullable(),
  publishedAt: z.string().nullable(),
  createdBy: z.number().nullable(),
  updatedBy: z.number().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
  forceHide: z.boolean().nullable(),
  isCarousel: z.boolean().nullable(),
}));

export const ListTagsResponseSchema = z.object({
  data: z.array(TagSchema),
});

export const GetTagByIdRequestSchema = z.object({
  id: z.number(),
  include_template: z.boolean().optional(),
});

export const GetTagByIdResponseSchema = z.object({
  data: TagSchema,
});

export const GetTagBySlugRequestSchema = z.object({
  slug: z.string(),
  include_template: z.boolean().optional(),
});

export const GetTagBySlugResponseSchema = z.object({
  data: TagSchema,
});

export const GetTagRelationshipsRequestSchema = z.object({
  id: z.number(),
  omit_empty: z.boolean().optional(),
  status: z.enum(['active', 'closed', 'all']).optional(),
});

export const RelatedTagSchema = z.object({
  id: z.string(),
  tagID: z.number().nullable(),
  relatedTagID: z.number().nullable(),
  rank: z.number().nullable(),
});

export const GetTagRelationshipsResponseSchema = z.object({
  data: z.array(RelatedTagSchema),
});

export const GetTagRelationshipsBySlugRequestSchema = z.object({
  slug: z.string(),
  omit_empty: z.boolean().optional(),
  status: z.enum(['active', 'closed', 'all']).optional(),
});

export const GetTagRelationshipsBySlugResponseSchema = z.object({
  data: z.array(RelatedTagSchema),
});

export const GetTagsRelatedToTagSlugRequestSchema = z.object({
  slug: z.string(),
  omit_empty: z.boolean().optional(),
  status: z.enum(['active', 'closed', 'all']).optional(),
});

export const GetTagsRelatedToTagSlugResponseSchema = z.object({
  data: z.array(TagSchema),
});

export const GetRelatedTagsRequestSchema = z.object({
  id: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});

export const GetRelatedTagsBySlugRequestSchema = z.object({
  slug: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});

// Import Tag type for the schema
import type { Tag } from '../types/tags.js';
