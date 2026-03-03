export type ConversionStatus = 'idle' | 'fetching' | 'converting' | 'completed' | 'error';

export type AudioFormat = 'mp3' | 'm4a' | 'wav' | 'flac';
export type AudioQuality = '320' | '192' | '128' | '96';

export interface VideoMetadata {
  youtubeTitle: string;
  youtubeDescription: string;
  thumbnailUrl?: string;
  artist?: string;
  title?: string;
  album?: string;
  genre?: string;
}

export interface ConversionState {
  status: ConversionStatus;
  progress: number;
  metadata: VideoMetadata | null;
  downloadUrl: string | null;
  error: string | null;
  format: AudioFormat;
  quality: AudioQuality;
}
