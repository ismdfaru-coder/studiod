export type ConversionStatus = 'idle' | 'fetching' | 'tagging' | 'converting' | 'completed' | 'error';

export interface VideoMetadata {
  youtubeTitle: string;
  youtubeDescription: string;
  artist: string;
  title: string;
  album: string;
  genre: string;
  thumbnailUrl?: string;
}

export interface ConversionState {
  status: ConversionStatus;
  progress: number;
  metadata: VideoMetadata | null;
  downloadUrl: string | null;
  error: string | null;
}
