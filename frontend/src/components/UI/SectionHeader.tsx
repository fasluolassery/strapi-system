import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  label?: string;
}

export function SectionHeader({ title, subtitle, label = "Discovery" }: SectionHeaderProps) {
  return (
    <div className="space-y-4 mb-12">
      <div className="flex items-center gap-4">
        <div className="w-12 h-1 bg-accent rounded-full" />
        <span className="text-xs font-bold tracking-[0.3em] uppercase text-accent">
          {label}
        </span>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}
