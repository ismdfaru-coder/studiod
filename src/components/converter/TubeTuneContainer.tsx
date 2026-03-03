'use client';

import React, { useState } from 'react';
import { UrlForm } from './UrlForm';
import { StatusCard } from './StatusCard';
import { DownloadCard } from './DownloadCard';
import type { ConversionState, AudioFormat, AudioQuality } from '@/lib/types';
import { fetchVideoInfo, simulateConversion } from '@/app/actions/conversion';
import { Music, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function TubeTuneContainer() {
  const [state, setState] = useState<ConversionState>({
    status: 'idle',
    progress: 0,
    metadata: null,
    downloadUrl: null,
    error: null,
    format: 'mp3',
    quality: '192',
  });

  const handleConvert = async (url: string, format: AudioFormat, quality: AudioQuality) => {
    try {
      // Step 1: Fetching Info
      setState(prev => ({ 
        ...prev, 
        status: 'fetching', 
        progress: 10, 
        error: null,
        format,
        quality
      }));
      
      const info = await fetchVideoInfo(url);
      setState(prev => ({ ...prev, metadata: info, progress: 30 }));

      // Step 2: Downloading & Converting (Simulating progress like in the Python hook)
      setState(prev => ({ ...prev, status: 'converting', progress: 40 }));
      
      const progressInterval = setInterval(() => {
        setState(prev => {
          if (prev.progress >= 95) {
            clearInterval(progressInterval);
            return prev;
          }
          return { ...prev, progress: prev.progress + 3 };
        });
      }, 150);

      const conversionResult = await simulateConversion(format, quality);
      clearInterval(progressInterval);
      
      // Step 3: Completed
      setState(prev => ({ 
        ...prev, 
        status: 'completed', 
        progress: 100, 
        downloadUrl: conversionResult.downloadUrl 
      }));

    } catch (err) {
      setState(prev => ({ 
        ...prev, 
        status: 'error', 
        error: "Download failed. FFmpeg or yt-dlp simulation error." 
      }));
    }
  };

  const reset = () => {
    setState({
      status: 'idle',
      progress: 0,
      metadata: null,
      downloadUrl: null,
      error: null,
      format: 'mp3',
      quality: '192',
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-red-600/10 text-red-600 mb-2">
          <Music className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          YT → MP3
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Fast and high-quality audio extraction.
        </p>
      </header>

      <main className="space-y-6">
        {state.status === 'idle' && (
          <UrlForm onConvert={handleConvert} isLoading={false} />
        )}

        {(state.status !== 'idle' && state.status !== 'error') && (
          <div className="space-y-6">
            <StatusCard status={state.status} progress={state.progress} />
            
            {state.status === 'completed' && state.downloadUrl && (
              <DownloadCard 
                url={state.downloadUrl} 
                onReset={reset} 
                title={state.metadata?.youtubeTitle}
                format={state.format}
              />
            )}
          </div>
        )}

        {state.status === 'error' && (
          <div className="space-y-4">
            <Alert variant="destructive" className="glass-morphism border-destructive/20 bg-destructive/5">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
            <button
              onClick={reset}
              className="w-full py-4 px-4 rounded-xl bg-secondary text-foreground hover:bg-secondary/80 transition-all font-bold"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      <footer className="text-center pt-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} YouTube Audio Downloader</p>
      </footer>
    </div>
  );
}
