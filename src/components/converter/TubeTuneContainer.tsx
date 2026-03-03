'use client';

import React, { useState } from 'react';
import { UrlForm } from './UrlForm';
import { StatusCard } from './StatusCard';
import { DownloadCard } from './DownloadCard';
import type { ConversionState } from '@/lib/types';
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
  });

  const handleConvert = async (url: string) => {
    try {
      // Step 1: Initializing
      setState(prev => ({ ...prev, status: 'fetching', progress: 10, error: null }));
      
      const info = await fetchVideoInfo(url);
      setState(prev => ({ ...prev, metadata: info, progress: 30 }));

      // Step 2: Downloading & Converting (Simulating progress)
      setState(prev => ({ ...prev, status: 'converting', progress: 40 }));
      
      const progressInterval = setInterval(() => {
        setState(prev => {
          if (prev.progress >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return { ...prev, progress: prev.progress + 5 };
        });
      }, 200);

      const conversionResult = await simulateConversion();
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
        error: "Failed to download MP3. Please check the URL and try again." 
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
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-red-600/10 text-red-600 mb-2">
          <Music className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          YT → MP3
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Fast and simple MP3 extraction.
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
              className="w-full py-3 px-4 rounded-xl bg-secondary text-foreground hover:bg-secondary/80 transition-all font-medium"
            >
              Try Again
            </button>
          </div>
        )}
      </main>

      <footer className="text-center pt-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} YT to MP3 Downloader</p>
      </footer>
    </div>
  );
}
