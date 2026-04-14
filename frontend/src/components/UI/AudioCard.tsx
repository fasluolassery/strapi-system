"use client";

import React from "react";
import { Play, Pause, Music } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { getStrapiMedia } from "@/lib/strapi";
import { cn } from "@/lib/utils";

interface AudioCardProps {
  id: string;
  title: string;
  author: string;
  url: string;
  cover?: string;
}

import { motion } from "framer-motion";

export function AudioCard({ id, title, author, url, cover }: AudioCardProps) {
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudio();
  
  const isCurrent = currentTrack?.id === id;
  const isActive = isCurrent && isPlaying;

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCurrent) {
      togglePlay();
    } else {
      playTrack({ id, title, url, cover, author });
    }
  };

  return (
    <div 
        onClick={handlePlay}
        className={cn(
            "group relative glass rounded-2xl p-4 flex items-center gap-5 cursor-pointer transition-colors duration-500",
            isCurrent ? "border-accent/40 bg-accent/5" : "hover:border-white/40 border-white/10"
        )}
    >
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-200 flex-shrink-0 relative">
        {cover ? (
          <img 
            src={cover} 
            alt={title} 
            className="w-full h-full object-cover" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-accent/10">
             <Music size={24} className="text-accent/40" />
          </div>
        )}
        <div className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity",
            isCurrent && "opacity-100"
        )}>
             {isActive ? <Pause size={20} className="text-white fill-current" /> : <Play size={20} className="text-white fill-current" />}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-base font-bold text-foreground truncate uppercase tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground truncate font-medium uppercase tracking-widest">
          {author || "Zameel Artist"}
        </p>
      </div>

      {isCurrent && (
        <div className="flex gap-1 items-end h-4 px-2">
            {[1, 2, 3].map((i) => (
                <div 
                    key={i}
                    className={cn(
                        "w-0.5 bg-accent rounded-full",
                        isActive ? (i === 2 ? "h-full" : "h-1/2") : "h-1/5"
                    )}
                />
            ))}
        </div>
      )}
    </div>
  );
}
