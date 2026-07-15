"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpandableCardProps {
  id: string;
  isExpanded: boolean;
  onToggle: () => void;
  onCollapse: () => void;
  collapsedContent: React.ReactNode;
  expandedContent: React.ReactNode;
  className?: string;
  ariaLabel: string;
}

export function ExpandableCard({
  id,
  isExpanded,
  onToggle,
  onCollapse,
  collapsedContent,
  expandedContent,
  className,
  ariaLabel,
}: ExpandableCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Collapse on click outside
  useEffect(() => {
    if (!isExpanded) return;

    function handleClickOutside(event: MouseEvent) {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        onCollapse();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExpanded, onCollapse]);

  // Collapse on Escape key
  useEffect(() => {
    if (!isExpanded) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCollapse();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded, onCollapse]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <motion.div
      ref={cardRef}
      layout={shouldReduceMotion ? false : "position"}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        // Stop toggle if click is on links/interactive items
        const target = e.target as HTMLElement;
        if (
          target.closest("a") ||
          target.closest("button") && !target.closest(".toggle-trigger")
        ) {
          return;
        }
        onToggle();
      }}
      aria-expanded={isExpanded}
      aria-label={ariaLabel}
      className={cn(
        "relative rounded-xl border transition-all duration-300 outline-none text-left cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-violet-500/50 dark:focus-visible:ring-cyan-400/50",
        // Glassmorphism default styling
        "bg-neutral-50/60 dark:bg-white/5 backdrop-blur-md border-neutral-200/80 dark:border-white/10 shadow-sm",
        isExpanded
          ? "ring-1 ring-violet-500/30 dark:ring-cyan-500/30 shadow-xl"
          : "hover:border-violet-500/30 dark:hover:border-cyan-500/30 hover:shadow-md",
        className
      )}
    >
      <div className="p-6">
        <div className="flex flex-col justify-between h-full">
          <AnimatePresence mode="wait">
            {!isExpanded ? (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                {collapsedContent}

                {/* Click to expand affordance */}
                <div className="flex items-center justify-end text-xs font-mono font-medium text-neutral-450 dark:text-neutral-500 mt-4 group/affordance">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-350 mr-1.5">
                    Click to expand
                  </span>
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Header with Close Affordance */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCollapse();
                    }}
                    className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-550 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    aria-label="Collapse card"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {expandedContent}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
