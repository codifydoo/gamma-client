import { z } from 'zod';

/**
 * Common Zod schemas shared across multiple API domains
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
