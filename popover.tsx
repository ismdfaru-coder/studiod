import { useConversions } from "@/hooks/use-conversions";
import { formatDistanceToNow } from "date-fns";
import { Download, FileAudio, AlertCircle, Clock } from "lucide-react";
import { buildUrl, api } from "@shared/routes";
import { motion } from "framer-motion";

export function ConversionHistory() {
  const { data: conversions, isLoading } = useConversions();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-32 bg-white/5 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!conversions || conversions.length === 0) {
    return (
      <div className="text-center py-12 px-4 glass-card rounded-3xl border-dashed">
        <Clock className="w-12 h-12 text-white/20 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-foreground">No recent conversions</h3>
        <p className="text-muted-foreground mt-2">Your converted files will appear here.</p>
      </div>
    );
  }

  // Filter out pending ones as they should be shown in the active area
  const historyItems = conversions.filter(c => c.status === "completed" || c.status === "failed");

  if (historyItems.length === 0) return null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold font-display flex items-center gap-2">
        <Clock className="w-5 h-5 text-muted-foreground" />
        Recent History
      </h3>
      
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {historyItems.map((conv) => (
          <motion.div 
            key={conv.id} 
            variants={item}
            className="group glass-card rounded-2xl p-4 hover-glow flex flex-col justify-between"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-lg ${conv.status === 'completed' ? 'bg-white/5 text-foreground' : 'bg-destructive/10 text-destructive'}`}>
                {conv.status === 'completed' ? <FileAudio className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-foreground truncate" title={conv.title || conv.url}>
                  {conv.title || "Unknown Audio"}
                </p>
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <span className="uppercase bg-white/10 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider">
                    {conv.format}
                  </span>
                  <span>{conv.quality} kbps</span>
                  <span>•</span>
                  <span>{conv.createdAt ? formatDistanceToNow(conv.createdAt, { addSuffix: true }) : 'Unknown time'}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex justify-end">
              {conv.status === 'completed' ? (
                <button
                  onClick={() => window.location.href = buildUrl(api.conversions.download.path, { id: conv.id })}
                  className="text-xs font-medium text-white/70 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              ) : (
                <span className="text-xs text-destructive flex items-center gap-1">
                  Failed to convert
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
