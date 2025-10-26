/**
 * Comments endpoint types for Polymarket Gamma API
 */

export interface ImageOptimization {
  id: string;
  imageUrlSource: string | null;
  imageUrlOptimized: string | null;
  imageSizeKbSource: number | null;
  imageSizeKbOptimized: number | null;
  imageOptimizedComplete: boolean | null;
  imageOptimizedLastUpdated: string | null;
  relID: number | null;
  field: string | null;
  relname: string | null;
}

export interface CommentPosition {
  tokenId: string | null;
  positionSize: string | null;
}

export interface CommentProfile {
  name: string | null;
  pseudonym: string | null;
  displayUsernamePublic: boolean | null;
  bio: string | null;
  isMod: boolean | null;
  isCreator: boolean | null;
  proxyWallet: string | null;
  baseAddress: string | null;
  profileImage: string | null;
  profileImageOptimized: ImageOptimization;
  positions: CommentPosition[];
}

export interface Reaction {
  id: string;
  commentID: number | null;
  reactionType: string | null;
  icon: string | null;
  userAddress: string | null;
  createdAt: string | null;
  profile: CommentProfile;
}

export interface Comment {
  id: string;
  body: string | null;
  parentEntityType: string | null;
  parentEntityID: number | null;
  parentCommentID: string | null;
  userAddress: string | null;
  replyAddress: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  profile: CommentProfile;
  reactions: Reaction[];
  reportCount: number | null;
  reactionCount: number | null;
}

export interface ListCommentsRequest {
  limit?: number;
  offset?: number;
  parent_entity_type?: string;
  parent_entity_id?: number;
  parent_comment_id?: string;
  user_address?: string;
  reply_address?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ListCommentsResponse {
  data: Comment[];
}

export interface GetCommentByIdRequest {
  id: string;
}

export interface GetCommentByIdResponse {
  data: Comment;
}

export interface GetCommentsByUserRequest {
  address: string;
  limit?: number;
  offset?: number;
}

export interface GetCommentsByUserResponse {
  data: Comment[];
}
