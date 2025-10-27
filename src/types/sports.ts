/**
 * Sports endpoint types for Polymarket Gamma API
 */

export interface ListTeamsParams {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  league?: string[];
  name?: string[];
  abbreviation?: string[];
}

export interface ListSportsMetadataParams {
  // The `/sports` endpoint accepts no query parameters
}

/**
 * Sports teams are returned by the `/teams` endpoint.  All string
 * properties are nullable and the `createdAt`/`updatedAt` values are ISO
 * formatted date‑time strings when present.
 */
export interface Team {
  id: number;
  name?: string | null | undefined;
  league?: string | null | undefined;
  record?: string | null | undefined;
  logo?: string | null | undefined;
  abbreviation?: string | null | undefined;
  alias?: string | null | undefined;
  createdAt?: string | null | undefined;
  updatedAt?: string | null | undefined;
}

/**
 * Metadata for each sport returned by the `/sports` endpoint.  Contains
 * display preferences and identifiers used elsewhere in the API.
 */
export interface ListTeamsRequest extends ListTeamsParams {}

export interface ListTeamsResponse {
  data: Team[];
  total: number;
  limit: number;
  offset: number;
}

export interface SportsMetadata {
  sport: string;
  /** URL to the sport's logo or image asset */
  image: string;
  /** URL to the official resolution source for the sport (e.g., league website) */
  resolution: string;
  /** Preferred ordering for sport display, typically "home" or "away" */
  ordering: string;
  /** Comma‑separated list of tag IDs associated with the sport */
  tags: string;
  /** Series identifier linking the sport to a specific tournament or season series */
  series: string;
}

export interface SportsMetadataResponse {
  data: SportsMetadata[];
}
