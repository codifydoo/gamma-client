/**
 * Tags endpoint types for Polymarket Gamma API
 */

export interface ListTagsParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  include_template?: boolean;
  is_carousel?: boolean;
}

export interface GetTagByIdParams {
  id: number;
  include_template?: boolean;
}

export interface GetTagBySlugParams {
  slug: string;
  include_template?: boolean;
}

export type TagStatus = 'active' | 'closed' | 'all';

export interface GetRelatedTagsByIdParams {
  id: number;
  omit_empty?: boolean;
  status?: TagStatus;
}

export interface GetRelatedTagsBySlugParams {
  slug: string;
  omit_empty?: boolean;
  status?: TagStatus;
}

export interface GetTagsRelatedToTagIdParams {
  id: number;
  omit_empty?: boolean;
  status?: TagStatus;
}

export interface GetTagsRelatedToTagSlugParams {
  slug: string;
  omit_empty?: boolean;
  status?: TagStatus;
}

/**
 * A tag identifies a thematic grouping or category on Polymarket.  Tags
 * can be attached to events, markets and series.  Many of the fields
 * may be `null` when no value has been set.
 */
export interface Tag {
  id: string;
  label?: string | null | undefined;
  slug?: string | null | undefined;
  forceShow?: boolean | null | undefined;
  publishedAt?: string | null | undefined;
  createdBy?: number | null | undefined;
  updatedBy?: number | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
  forceHide?: boolean | null | undefined;
  isCarousel?: boolean | null | undefined;
}

/**
 * Relationship between two tags.  This object is returned when
 * requesting related tags for a specific tag ID or slug.
 */
export interface RelatedTag {
  id: string;
  tagID?: number | null | undefined;
  relatedTagID?: number | null | undefined;
  rank?: number | null | undefined;
}
