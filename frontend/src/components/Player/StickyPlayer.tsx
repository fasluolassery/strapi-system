"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatTime } from "@/lib/utils";

export function StickyPlayer() {
  const { currentTrack, isPlaying, togglePlay, progress, duration } = useAudio();

  if (!currentTrack) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none"
      >
        <div className="max-w-5xl mx-auto glass rounded-2xl p-4 shadow-2xl pointer-events-auto border border-white/20 backdrop-blur-xl bg-white/10 flex items-center gap-6">
          
          {/* Track Info */}
          <div className="flex items-center gap-4 min-w-[200px] flex-1">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-200 flex-shrink-0 relative group">
              {currentTrack.cover ? (
                <img src={currentTrack.cover} alt={currentTrack.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-accent/20">
                    <div className="w-4 h-4 rounded-full bg-accent animate-pulse" />
                </div>
              )}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-bold text-foreground truncate uppercase tracking-tight">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-muted-foreground truncate font-medium">
                {currentTrack.author || "Zameel Artist"}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="flex items-center gap-6">
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button 
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <SkipForward size={20} fill="currentColor" />
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full max-w-md flex items-center gap-3">
              <span className="text-[10px] font-mono tabular-nums text-muted-foreground">
                {formatTime(progress)}
              </span>
              <div className="flex-1 h-1 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden relative">
                <motion.div 
                    className="absolute inset-y-0 left-0 bg-accent"
                    style={{ width: `${(progress / duration) * 100}%` }}
                />
              </div>
              <span className="text-[10px] font-mono tabular-nums text-muted-foreground">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Extra Controls (Desktop) */}
          <div className="hidden md:flex items-center gap-4 flex-1 justify-end">
             <button className="text-muted-foreground hover:text-foreground transition-colors">
                <Maximize2 size={18} />
             </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
