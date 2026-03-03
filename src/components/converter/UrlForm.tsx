'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link2, Settings2 } from 'lucide-react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import type { AudioFormat, AudioQuality } from '@/lib/types';

interface UrlFormProps {
  onConvert: (url: string, format: AudioFormat, quality: AudioQuality) => void;
  isLoading: boolean;
}

export function UrlForm({ onConvert, isLoading }: UrlFormProps) {
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState<AudioFormat>('mp3');
  const [quality, setQuality] = useState<AudioQuality>('192');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    onConvert(url, format, quality);
  };

  const isYouTubeUrl = (val: string) => {
    const v = val.toLowerCase();
    return v.includes('youtube.com/') || v.includes('youtu.be/');
  };

  return (
    <Card className="border-border/50 bg-[#111] backdrop-blur-sm overflow-hidden shadow-xl border-t-4 border-t-red-600">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 pl-1 uppercase tracking-widest flex items-center gap-2">
              <Link2 className="w-3 h-3" /> YouTube URL
            </label>
            <Input
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              className="h-14 bg-[#222] border-[#333] text-white text-lg rounded-xl focus:ring-red-600 focus:border-red-600 transition-all placeholder:text-gray-600"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 pl-1 uppercase tracking-widest flex items-center gap-2">
                <Settings2 className="w-3 h-3" /> Quality
              </label>
              <Select value={quality} onValueChange={(v) => setQuality(v as AudioQuality)}>
                <SelectTrigger className="h-12 bg-[#222] border-[#333] text-white rounded-xl">
                  <SelectValue placeholder="Quality" />
                </SelectTrigger>
                <SelectContent className="bg-[#222] border-[#333] text-white">
                  <SelectItem value="320">320 kbps (Best)</SelectItem>
                  <SelectItem value="192">192 kbps (Standard)</SelectItem>
                  <SelectItem value="128">128 kbps (Medium)</SelectItem>
                  <SelectItem value="96">96 kbps (Small)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 pl-1 uppercase tracking-widest flex items-center gap-2">
                <Settings2 className="w-3 h-3" /> Format
              </label>
              <Select value={format} onValueChange={(v) => setFormat(v as AudioFormat)}>
                <SelectTrigger className="h-12 bg-[#222] border-[#333] text-white rounded-xl">
                  <SelectValue placeholder="Format" />
                </SelectTrigger>
                <SelectContent className="bg-[#222] border-[#333] text-white">
                  <SelectItem value="mp3">MP3</SelectItem>
                  <SelectItem value="m4a">M4A</SelectItem>
                  <SelectItem value="wav">WAV</SelectItem>
                  <SelectItem value="flac">FLAC</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !isYouTubeUrl(url)}
            className="w-full h-14 text-lg font-bold rounded-xl bg-[#ff3c3c] text-white hover:bg-[#ff3c3c]/90 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:bg-gray-800"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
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
