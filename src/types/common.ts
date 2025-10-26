/**
 * Common types shared across multiple API domains
 */

export interface ImageOptimization {
  id: string;
  url: string;
  width: number;
  height: number;
  format: string;
  quality: number;
}

export interface Chat {
  id: string;
  channelId: string | null;
  channelName: string | null;
  channelImage: string | null;
  live: boolean | null;
  startTime: string | null;
  endTime: string | null;
}
