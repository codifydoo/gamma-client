import { z } from 'zod';

/**
 * Sports endpoint Zod schemas for Polymarket Gamma API
 */

export const ListTeamsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  order: z.string().optional(),
  ascending: z.boolean().optional(),
  league: z.array(z.string()).optional(),
  name: z.array(z.string()).optional(),
  abbreviation: z.array(z.string()).optional(),
});

export const TeamSchema = z.object({
  id: z.number(),
  name: z.string().nullable(),
  league: z.string().nullable(),
  record: z.string().nullable(),
  logo: z.string().nullable(),
  abbreviation: z.string().nullable(),
  alias: z.string().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
});

export const ListTeamsResponseSchema = z.object({
  data: z.array(TeamSchema),
});

export const SportsMetadataRequestSchema = z.object({});

export const SportsMetadataSchema = z.object({
  sport: z.string(),
  image: z.string(),
  resolution: z.string(),
  ordering: z.string(),
  tags: z.string(),
  series: z.string(),
});

export const SportsMetadataResponseSchema = z.object({
  data: z.array(SportsMetadataSchema),
});
