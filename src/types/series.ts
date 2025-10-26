/**
 * Series endpoint types for Polymarket Gamma API
 */

export interface ImageOptimization {
  id: string;
  url: string;
  width: number;
  height: number;
  format: string;
  quality: number;
}

export interface ListSeriesRequest {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  active?: boolean;
  closed?: boolean;
  archived?: boolean;
  new?: boolean;
  featured?: boolean;
  restricted?: boolean;
  isTemplate?: boolean;
  tags?: string[];
  publishedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  createdAt?: string;
  updatedAt?: string;
  commentsEnabled?: boolean;
}

export interface Series {
  id: string;
  ticker: string | null;
  slug: string | null;
  title: string | null;
  subtitle: string | null;
  collectionType: string | null;
  description: string | null;
  tags: string | null;
  image: string | null;
  icon: string | null;
  headerImage: string | null;
  layout: string | null;
  active: boolean | null;
  closed: boolean | null;
  archived: boolean | null;
  new: boolean | null;
  featured: boolean | null;
  restricted: boolean | null;
  isTemplate: boolean | null;
  templateVariables: string | null;
  publishedAt: string | null;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  commentsEnabled: boolean | null;
  imageOptimized: ImageOptimization | null;
  iconOptimized: ImageOptimization | null;
  headerImageOptimized: ImageOptimization | null;
}

export interface ListSeriesResponse {
  data: Series[];
}

export interface GetSeriesByIdRequest {
  id: number;
  include_template?: boolean;
}

export interface GetSeriesByIdResponse {
  data: Series;
}
