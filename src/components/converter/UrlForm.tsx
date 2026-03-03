'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link2 } from 'lucide-react';

interface UrlFormProps {
  onConvert: (url: string) => void;
  isLoading: boolean;
}

export function UrlForm({ onConvert, isLoading }: UrlFormProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    onConvert(url);
  };

  const isYouTubeUrl = (val: string) => {
    return val.includes('youtube.com/') || val.includes('youtu.be/');
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-xl">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white pl-1">YouTube URL:</label>
            <div className="relative">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="url"
                placeholder="Paste URL here..."
                className="pl-10 h-14 bg-[#222] border-border/50 text-white text-lg rounded-xl focus:ring-red-600 focus:border-red-600 transition-all"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={isLoading || !isYouTubeUrl(url)}
            className="w-full h-14 text-lg font-bold rounded-xl bg-[#ff3c3c] text-white hover:bg-[#ff3c3c]/90 transition-all shadow-lg"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Downloading...
              </span>
            ) : (
              "Download MP3"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
