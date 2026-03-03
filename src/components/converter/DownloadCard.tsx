'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, CheckCircle } from 'lucide-react';

interface DownloadCardProps {
  url: string;
  onReset: () => void;
  title?: string;
  format?: string;
}

export function DownloadCard({ url, onReset, title, format = 'mp3' }: DownloadCardProps) {
  /**
   * Sanitizes the filename using the actual video title fetched from metadata.
   * Matches '%(title)s.%(ext)s' logic from your script.
   */
  const sanitizedTitle = title 
    ? title.trim().replace(/[^a-z0-9]/gi, '_').replace(/_+/g, '_') 
    : "youtube_audio";
    
  const fileName = `${sanitizedTitle}.${format}`;

  return (
    <Card className="border-red-600/30 bg-red-600/5 backdrop-blur-md shadow-2xl animate-in slide-in-from-top-4 duration-500 overflow-hidden">
      <CardContent className="p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">✓ Audio Ready!</h3>
          <p className="text-muted-foreground line-clamp-2 italic px-4">
            {title ? `"${title}.${format}"` : `The ${format.toUpperCase()} file`}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            className="w-full h-14 text-lg font-bold bg-[#ff3c3c] text-white hover:bg-[#ff3c3c]/90 rounded-xl shadow-lg shadow-red-600/20"
          >
            <a href={url} download={fileName}>
              <Download className="w-5 h-5 mr-2" />
              Download {format.toUpperCase()}
            </a>
          </Button>
          <Button
            variant="ghost"
            onClick={onReset}
            className="w-full h-12 text-muted-foreground hover:text-white transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Download Another URL
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
