/**
 * Sports endpoint types for Polymarket Gamma API
 */

export interface ListTeamsRequest {
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  league?: string[];
  name?: string[];
  abbreviation?: string[];
}

export interface Team {
  id: number;
  name: string | null;
  league: string | null;
  record: string | null;
  logo: string | null;
  abbreviation: string | null;
  alias: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface ListTeamsResponse {
  data: Team[];
}

export interface SportsMetadataRequest {
  // No parameters typically
}

export interface SportsMetadata {
  sport: string;
  image: string;
  resolution: string;
  ordering: string;
  tags: string;
  series: string;
}

export interface SportsMetadataResponse {
  data: SportsMetadata[];
}
