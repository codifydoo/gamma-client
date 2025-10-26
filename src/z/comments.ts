import { z } from 'zod';

/**
 * Comments endpoint Zod schemas for Polymarket Gamma API
 */

export const ImageOptimizationSchema = z.object({
  id: z.string(),
  imageUrlSource: z.string().nullable(),
  imageUrlOptimized: z.string().nullable(),
  imageSizeKbSource: z.number().nullable(),
  imageSizeKbOptimized: z.number().nullable(),
  imageOptimizedComplete: z.boolean().nullable(),
  imageOptimizedLastUpdated: z.string().nullable(),
  relID: z.number().nullable(),
  field: z.string().nullable(),
  relname: z.string().nullable(),
});

export const CommentPositionSchema = z.object({
  tokenId: z.string().nullable(),
  positionSize: z.string().nullable(),
});

export const CommentProfileSchema = z.object({
  name: z.string().nullable(),
  pseudonym: z.string().nullable(),
  displayUsernamePublic: z.boolean().nullable(),
  bio: z.string().nullable(),
  isMod: z.boolean().nullable(),
  isCreator: z.boolean().nullable(),
  proxyWallet: z.string().nullable(),
  baseAddress: z.string().nullable(),
  profileImage: z.string().nullable(),
  profileImageOptimized: ImageOptimizationSchema,
  positions: z.array(CommentPositionSchema),
});

export const ReactionSchema = z.object({
  id: z.string(),
  commentID: z.number().nullable(),
  reactionType: z.string().nullable(),
  icon: z.string().nullable(),
  userAddress: z.string().nullable(),
  createdAt: z.string().nullable(),
  profile: CommentProfileSchema,
});

export const CommentSchema: z.ZodType<Comment> = z.lazy(() => z.object({
  id: z.string(),
  body: z.string().nullable(),
  parentEntityType: z.string().nullable(),
  parentEntityID: z.number().nullable(),
  parentCommentID: z.string().nullable(),
  userAddress: z.string().nullable(),
  replyAddress: z.string().nullable(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
  profile: CommentProfileSchema,
  reactions: z.array(ReactionSchema),
  reportCount: z.number().nullable(),
  reactionCount: z.number().nullable(),
}));

export const ListCommentsRequestSchema = z.object({
  limit: z.number().optional(),
  offset: z.number().optional(),
  parent_entity_type: z.string().optional(),
  parent_entity_id: z.number().optional(),
  parent_comment_id: z.string().optional(),
  user_address: z.string().optional(),
  reply_address: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export const ListCommentsResponseSchema = z.object({
  data: z.array(CommentSchema),
});

export const GetCommentByIdRequestSchema = z.object({
  id: z.string(),
});

export const GetCommentByIdResponseSchema = z.object({
  data: CommentSchema,
});

export const GetCommentsByUserRequestSchema = z.object({
  address: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
});

export const GetCommentsByUserResponseSchema = z.object({
  data: z.array(CommentSchema),
});

// Import Comment type for the schema
import type { Comment } from '../types/comments.js';
