'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link2, Sparkles } from 'lucide-react';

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
          <div className="relative">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="url"
              placeholder="Paste YouTube video URL here..."
              className="pl-10 h-14 bg-background/50 border-border/50 text-lg rounded-xl focus:ring-primary focus:border-primary transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <Button
            type="submit"
            disabled={isLoading || !isYouTubeUrl(url)}
            className="w-full h-14 text-lg font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all group"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 transition-transform group-hover:scale-110" />
                Convert to MP3
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
