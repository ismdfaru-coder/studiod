'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Disc, Music, Tag, Sparkles } from 'lucide-react';
import type { VideoMetadata } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface MetadataPreviewProps {
  metadata: VideoMetadata;
  isTagging: boolean;
}

export function MetadataPreview({ metadata, isTagging }: MetadataPreviewProps) {
  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden shadow-lg animate-in fade-in zoom-in-95 duration-500">
      <CardHeader className="pb-2 border-b border-border/20">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            AI-Enhanced Metadata
          </CardTitle>
          <Badge variant="secondary" className="bg-primary/20 text-primary border-none flex items-center gap-1 py-1">
            <Sparkles className="w-3 h-3" />
            AI Processed
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-accent mt-1 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Artist</p>
                {isTagging ? <Skeleton className="h-5 w-32 mt-1" /> : <p className="text-lg font-semibold">{metadata.artist || 'N/A'}</p>}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Music className="w-5 h-5 text-accent mt-1 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Title</p>
                {isTagging ? <Skeleton className="h-5 w-48 mt-1" /> : <p className="text-lg font-semibold">{metadata.title || 'N/A'}</p>}
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Disc className="w-5 h-5 text-accent mt-1 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Album</p>
                {isTagging ? <Skeleton className="h-5 w-40 mt-1" /> : <p className="text-lg font-semibold">{metadata.album || 'Single'}</p>}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Tag className="w-5 h-5 text-accent mt-1 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Genre</p>
                {isTagging ? <Skeleton className="h-5 w-24 mt-1" /> : <p className="text-lg font-semibold">{metadata.genre || 'Various'}</p>}
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border/20">
          <p className="text-xs text-muted-foreground italic">
            Source: <span className="opacity-70">{metadata.youtubeTitle}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
