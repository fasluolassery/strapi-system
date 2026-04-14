"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface MotionWrapperProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
}

export function MotionProvider({ children, className }: MotionWrapperProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

interface StaggeredGridProps {
    children: React.ReactNode;
    className?: string;
}

export function StaggeredGrid({ children, className }: StaggeredGridProps) {
    return (
        <div className={className}>
            {children}
        </div>
    );
}

const staggeredContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggeredItem = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const // Fixed: explicitly defined as tuple
    }
  },
};
