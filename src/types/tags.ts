/**
 * Tags endpoint types for Polymarket Gamma API
 */

export interface ListTagsRequest {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  include_template?: boolean;
  is_carousel?: boolean;
}

export interface Tag {
  id: string;
  label: string | null;
  slug: string | null;
  forceShow: boolean | null;
  publishedAt: string | null;
  createdBy: number | null;
  updatedBy: number | null;
  createdAt: string | null;
  updatedAt: string | null;
  forceHide: boolean | null;
  isCarousel: boolean | null;
}

export interface ListTagsResponse {
  data: Tag[];
}

export interface GetTagByIdRequest {
  id: number;
  include_template?: boolean;
}

export interface GetTagByIdResponse {
  data: Tag;
}

export interface GetTagBySlugRequest {
  slug: string;
  include_template?: boolean;
}

export interface GetTagBySlugResponse {
  data: Tag;
}

export interface GetTagRelationshipsRequest {
  id: number;
  omit_empty?: boolean;
  status?: 'active' | 'closed' | 'all';
}

export interface RelatedTag {
  id: string;
  tagID: number | null;
  relatedTagID: number | null;
  rank: number | null;
}

export interface GetTagRelationshipsResponse {
  data: RelatedTag[];
}

export interface GetTagRelationshipsBySlugRequest {
  slug: string;
  omit_empty?: boolean;
  status?: 'active' | 'closed' | 'all';
}

export interface GetTagRelationshipsBySlugResponse {
  data: RelatedTag[];
}

export interface GetTagsRelatedToTagSlugRequest {
  slug: string;
  omit_empty?: boolean;
  status?: 'active' | 'closed' | 'all';
}

export interface GetTagsRelatedToTagSlugResponse {
  data: Tag[];
}

export interface GetRelatedTagsRequest {
  id: string;
  limit?: number;
  offset?: number;
}

export interface GetRelatedTagsBySlugRequest {
  slug: string;
  limit?: number;
  offset?: number;
}
