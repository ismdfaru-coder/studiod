export type ConversionStatus = 'idle' | 'fetching' | 'converting' | 'completed' | 'error';

export interface VideoMetadata {
  youtubeTitle: string;
  youtubeDescription: string;
  thumbnailUrl?: string;
}

export interface ConversionState {
  status: ConversionStatus;
  progress: number;
  metadata: VideoMetadata | null;
  downloadUrl: string | null;
  error: string | null;
}
