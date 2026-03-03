'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, FileAudio } from 'lucide-react';

interface DownloadCardProps {
  url: string;
  onReset: () => void;
  title?: string;
}

export function DownloadCard({ url, onReset, title }: DownloadCardProps) {
  // Sanitize the filename to remove invalid characters
  const fileName = title 
    ? `${title.replace(/[^a-z0-9]/gi, '_').replace(/_+/g, '_').toLowerCase()}.mp3` 
    : "downloaded-audio.mp3";

  return (
    <Card className="border-accent/30 bg-accent/5 backdrop-blur-md shadow-2xl animate-in slide-in-from-top-4 duration-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <FileAudio className="w-24 h-24" />
      </div>
      <CardContent className="p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 text-accent">
            <Download className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold">Your MP3 is ready!</h3>
          <p className="text-muted-foreground line-clamp-1 px-4">
            {title ? `"${title}"` : "The audio"} has been extracted and converted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            className="flex-1 h-14 text-lg font-bold bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl shadow-lg shadow-accent/20"
          >
            <a href={url} download={fileName}>
              <Download className="w-5 h-5 mr-2" />
              Download MP3
            </a>
          </Button>
          <Button
            variant="outline"
            onClick={onReset}
            className="flex-1 h-14 text-lg font-semibold border-border bg-transparent hover:bg-secondary rounded-xl"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            New Conversion
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
