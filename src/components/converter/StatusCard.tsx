'use client';

import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, CheckCircle2, Search, Music2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ConversionStatus } from '@/lib/types';

interface StatusCardProps {
  status: ConversionStatus;
  progress: number;
}

const statusMap: Record<ConversionStatus, { label: string; icon: any; color: string }> = {
  idle: { label: 'Ready', icon: Search, color: 'text-muted-foreground' },
  fetching: { label: 'Downloading...', icon: Search, color: 'text-red-500' },
  converting: { label: 'Saving MP3...', icon: Music2, color: 'text-red-500' },
  completed: { label: '✓ Done!', icon: CheckCircle2, color: 'text-green-500' },
  error: { label: 'Failed.', icon: CheckCircle2, color: 'text-destructive' },
};

export function StatusCard({ status, progress }: StatusCardProps) {
  const currentStatus = statusMap[status] || statusMap.idle;
  const Icon = currentStatus.icon;

  return (
    <Card className="border-border/50 bg-card/30 backdrop-blur-sm shadow-lg overflow-hidden border-l-4 border-l-red-600">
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
            </div>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2 bg-background/50" />
      </CardContent>
    </Card>
  );
}
