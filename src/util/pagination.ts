export interface CursorPaginationParams {
  limit?: number;
  cursor?: string;
}

export interface OffsetPaginationParams {
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor?: string;
  hasMore?: boolean;
}

export function buildCursorParams(
  params: CursorPaginationParams
): Record<string, string> {
  const query: Record<string, string> = {};

  if (params.limit !== undefined) {
    query.limit = params.limit.toString();
  }

  if (params.cursor) {
    query.cursor = params.cursor;
  }

  return query;
}

export function buildOffsetParams(
  params: OffsetPaginationParams
): Record<string, string> {
  const query: Record<string, string> = {};

  if (params.limit !== undefined) {
    query.limit = params.limit.toString();
  }

  if (params.offset !== undefined) {
    query.offset = params.offset.toString();
  }

  return query;
}
