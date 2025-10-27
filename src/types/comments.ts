/**
 * Comments endpoint types for Polymarket Gamma API
 */

import type { ImageOptimization } from './common.js';

export interface ListCommentsParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  parent_entity_type?: 'Event' | 'Series' | 'market';
  parent_entity_id?: number;
  get_positions?: boolean;
  holders_only?: boolean;
}

export interface GetCommentsByIdParams {
  id: number;
  get_positions?: boolean;
}

export interface GetCommentsByUserAddressParams {
  user_address: string;
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
}

export interface ListCommentsRequest extends ListCommentsParams {}

export interface ListCommentsResponse {
  data: Comment[];
  total: number;
  limit: number;
  offset: number;
}

/**
 * Holds a user's position for a specific token within the comment context.
 */
export interface CommentPosition {
  tokenId?: string | null | undefined;
  positionSize?: string | null | undefined;
}

/**
 * Minimal profile information returned within a comment.  Includes
 * profile image optimisation and any associated positions.
 */
export interface CommentProfile {
  name?: string | null | undefined;
  pseudonym?: string | null | undefined;
  displayUsernamePublic?: boolean | null | undefined;
  bio?: string | null | undefined;
  isMod?: boolean | null | undefined;
  isCreator?: boolean | null | undefined;
  proxyWallet?: string | null | undefined;
  baseAddress?: string | null | undefined;
  profileImage?: string | null | undefined;
  profileImageOptimized?: ImageOptimization | undefined;
  positions?: CommentPosition[] | undefined;
}

/**
 * Reaction attached to a comment.  Reactions may include an associated
 * profile for the reacting user when available.
 */
export interface Reaction {
  id: string;
  commentID?: number | null | undefined;
  reactionType?: string | null | undefined;
  icon?: string | null | undefined;
  userAddress?: string | null | undefined;
  createdAt?: string | null | undefined;
  profile?: CommentProfile | undefined;
}

/**
 * A comment on an event, series or market.  Comments include the
 * associated commenter profile and any reactions.
 */
export interface Comment {
  id: string;
  body?: string | null | undefined;
  parentEntityType?: string | null | undefined;
  parentEntityID?: number | null | undefined;
  parentCommentID?: string | null | undefined;
  userAddress?: string | null | undefined;
  replyAddress?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  profile: CommentProfile;
  reactions: Reaction[];
  reportCount?: number | null | undefined;
  reactionCount?: number | null | undefined;
}
