"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { User, Cpu, ShieldCheck } from "lucide-react";

export function About() {
  const highlightChips = [
    "AI/ML Agent Architecture",
    "Model Context Protocol (MCP)",
    "Production Telegram Bots",
    "Docker & Render Deployments",
    "Exploratory Data Analysis",
    "Electrical Engineering Systems"
  ];

  return (
    <section id="about" className="py-20 relative bg-neutral-50/50 dark:bg-neutral-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            About Me
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Text */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-neutral-600 dark:text-neutral-350 leading-relaxed text-lg">
              I am an AI/ML Engineer and currently a B.Tech student in Electrical Engineering at the{" "}
              <strong className="text-neutral-900 dark:text-white">National Institute of Technology (NIT), Hamirpur</strong>.
              I focus on building production-ready cognitive workflows, custom multi-server Model Context Protocol (MCP) integrations, and deploying robust data pipelines.
            </p>
            <p className="text-neutral-600 dark:text-neutral-350 leading-relaxed">
              My engineering background enables me to approach AI development with system-level rigor. At GoRan AI, I built and deployed production lead-qualification agents handling complex tool-calling pipelines for calendars and emails via OAuth2, backing them with highly structured Supabase schemata and Dockerized deployments. My work merges predictive model fundamentals with real-world agent orchestration layers.
            </p>

            <div className="pt-4">
              <h3 className="text-sm font-semibold tracking-wider uppercase text-neutral-450 dark:text-neutral-550 font-mono mb-4">
                Core Competencies & Focus Areas
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {highlightChips.map((chip, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-md text-xs font-mono font-medium border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-750 dark:text-neutral-300"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Side Info Cards */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-violet-600 dark:text-cyan-400" />
                <span>Build Philosophy</span>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                I avoid buzzword-heavy AI wrapping. I focus on sub-40ms database query loops, reliable OAuth exception fallbacks, Dockerized process containerization, and structured data execution patterns.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>System Rigor</span>
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Combining Electrical Engineering curriculum with AI orchestration helps me optimize pipelines for efficiency, scalability, and error-resiliency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
