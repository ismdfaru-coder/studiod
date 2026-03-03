import { formatDistanceToNow } from "date-fns";
import { CheckCircle2, CircleDashed, Download, FileAudio, Loader2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useConversion } from "@/hooks/use-conversions";
import { buildUrl, api } from "@shared/routes";

interface ConversionStatusProps {
  id: number;
}

export function ConversionStatus({ id }: ConversionStatusProps) {
  const { data: conversion, isLoading } = useConversion(id);

  if (isLoading || !conversion) {
    return (
      <div className="glass-card rounded-2xl p-6 flex items-center justify-center min-h-[120px]">
        <Loader2 className="w-6 h-6 text-muted-foreground animate-spin" />
      </div>
    );
  }

  const isComplete = conversion.status === "completed";
  const isFailed = conversion.status === "failed";
  const isActive = ["pending", "downloading", "processing"].includes(conversion.status);

  const handleDownload = () => {
    window.location.href = buildUrl(api.conversions.download.path, { id: conversion.id });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card rounded-2xl p-6 overflow-hidden relative ${
        isActive ? 'border-accent/30 shadow-[0_0_30px_-10px_rgba(59,130,246,0.2)]' : ''
      }`}
    >
      {/* Animated background gradient for active state */}
      {isActive && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent z-0"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      )}

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto overflow-hidden">
          <div className={`p-3 rounded-xl flex-shrink-0 ${
            isComplete ? 'bg-green-500/10 text-green-400' :
            isFailed ? 'bg-destructive/10 text-destructive' :
            'bg-accent/10 text-accent'
          }`}>
            {isComplete ? <CheckCircle2 className="w-6 h-6" /> :
             isFailed ? <XCircle className="w-6 h-6" /> :
             <Loader2 className="w-6 h-6 animate-spin" />}
          </div>
          
          <div className="min-w-0 flex-1">
            <h4 className="font-semibold text-foreground truncate">
              {conversion.title || "Processing Audio..."}
            </h4>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <span className="uppercase font-medium tracking-wider text-xs bg-white/5 px-2 py-0.5 rounded-md">
                {conversion.format}
              </span>
              <span>•</span>
              <span>{conversion.quality} kbps</span>
              <span>•</span>
              <span className="capitalize">{conversion.status}</span>
            </div>
            {isFailed && conversion.error && (
              <p className="text-xs text-destructive mt-2">{conversion.error}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          {isComplete && (
            <button
              onClick={handleDownload}
              className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-medium bg-white text-black hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-white/10"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          )}
          {isActive && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-4 py-2.5 rounded-xl">
              <CircleDashed className="w-4 h-4 animate-spin" />
              Working...
            </div>
          )}
        </div>
      </div>

      {isActive && (
        <div className="h-1 w-full bg-white/5 absolute bottom-0 left-0">
          <motion.div 
            className="h-full bg-accent"
            initial={{ width: "0%" }}
            animate={{ width: conversion.status === 'downloading' ? '40%' : conversion.status === 'processing' ? '80%' : '10%' }}
            transition={{ duration: 1 }}
          />
        </div>
      )}
    </motion.div>
  );
}
