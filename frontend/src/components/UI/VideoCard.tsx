"use client";

import React from "react";
import { Play } from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";

interface VideoCardProps {
  title: string;
  category: string;
  thumbnail: string;
}

import { motion } from "framer-motion";

export function VideoCard({ title, category, thumbnail }: VideoCardProps) {
  return (
    <div className="group relative glass rounded-2xl overflow-hidden cursor-pointer shadow-sm">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover grayscale transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
             <div className="w-16 h-16 rounded-full glass border-white/40 flex items-center justify-center text-white backdrop-blur-md">
                <Play size={24} fill="currentColor" />
             </div>
        </div>
      </div>
      <div className="p-5 space-y-2 bg-white/5 backdrop-blur-sm">
        <span className="text-[10px] font-bold tracking-widest uppercase text-accent/80">
          {category}
        </span>
        <h3 className="text-lg font-bold text-foreground line-clamp-1 flex items-center gap-2">
          {title}
        </h3>
      </div>
    </div>
  );
}
