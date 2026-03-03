'use client';

import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, CheckCircle2, Search, Cpu, Music2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ConversionStatus } from '@/lib/types';

interface StatusCardProps {
  status: ConversionStatus;
  progress: number;
}

const statusMap: Record<ConversionStatus, { label: string; icon: any; color: string }> = {
  idle: { label: 'Ready', icon: Search, color: 'text-muted-foreground' },
  fetching: { label: 'Fetching video metadata...', icon: Search, color: 'text-accent' },
  tagging: { label: 'Analyzing audio with AI...', icon: Cpu, color: 'text-primary' },
  converting: { label: 'Extracting high-quality MP3...', icon: Music2, color: 'text-accent' },
  completed: { label: 'Conversion complete!', icon: CheckCircle2, color: 'text-green-500' },
  error: { label: 'Conversion failed', icon: CheckCircle2, color: 'text-destructive' },
};

export function StatusCard({ status, progress }: StatusCardProps) {
  const currentStatus = statusMap[status] || statusMap.idle;
  const Icon = currentStatus.icon;

  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm shadow-lg overflow-hidden border-l-4 border-l-primary">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-background/50", currentStatus.color)}>
              {status !== 'completed' && status !== 'idle' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Icon className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className="font-medium text-foreground">{currentStatus.label}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{status}</p>
            </div>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2 bg-background/50" />
      </CardContent>
    </Card>
  );
}
