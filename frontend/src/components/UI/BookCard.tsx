"use client";

import React from "react";
import { BookOpen, Download } from "lucide-react";
import { getStrapiMedia } from "@/lib/strapi";

interface BookCardProps {
  title: string;
  author: string;
  cover: string;
  fileUrl: string;
}

import { motion } from "framer-motion";

export function BookCard({ title, author, cover, fileUrl }: BookCardProps) {
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-500">
      <div className="aspect-[3/4] relative rounded-xl overflow-hidden shadow-xl mb-6">
        <img 
          src={cover} 
          alt={title} 
          className="w-full h-full object-cover grayscale transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
             <a 
                href={fileUrl} 
                target="_blank" 
                className="w-full py-3 rounded-full bg-accent text-white font-bold flex items-center justify-center gap-2"
             >
                <BookOpen size={18} />
                Read Now
             </a>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-foreground line-clamp-1 tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground font-medium uppercase tracking-[0.1em]">
          {author || "Published by Zameel"}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
           <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
                Digital Edition
           </span>
           <a href={fileUrl} download className="text-muted-foreground hover:text-accent transition-colors">
                <Download size={18} />
           </a>
      </div>
    </div>
  );
}
