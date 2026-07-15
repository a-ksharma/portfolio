"use client";

import { motion, Variants, useReducedMotion } from "framer-motion";
import { Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { useEffect, useState } from "react";

export function Hero() {
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [currentLineText, setCurrentLineText] = useState("");
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const lines = [
    "aks$ initialize_mcp_client --server ledger-flow",
    "✔ FastMCP environment configured.",
    "🤖 Connecting to Supabase Postgres cluster... Connected",
    "⚡ Routing lead-qualification webhooks via Groq LLM...",
    "🔑 OAuth2 Google Calendar/Gmail credentials... Validated",
    "🚀 System operational. Active and listening."
  ];

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsDone(true);
      return;
    }

    const fullText = lines[currentLineIndex];
    let charIndex = 0;
    
    // Command lines type slower, system output lines appear faster
    const isCommand = fullText.startsWith("aks$");
    const typingSpeed = isCommand ? 35 : 12;

    const interval = setInterval(() => {
      if (charIndex < fullText.length) {
        setCurrentLineText(fullText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(interval);
        const timeout = setTimeout(() => {
          setCompletedLines((prev) => [...prev, fullText]);
          setCurrentLineText("");
          setCurrentLineIndex((prev) => prev + 1);
        }, isCommand ? 350 : 150);
        return () => clearTimeout(timeout);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [currentLineIndex]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.05),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.05),transparent_50%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-600 dark:text-cyan-400 text-xs font-semibold font-mono tracking-wider w-fit mb-6">
            <span className="w-2 h-2 rounded-full bg-violet-600 dark:bg-cyan-400 animate-pulse" />
            <span>ACTIVE PIPELINE ONLINE</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-tight"
          >
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">{profile.name}</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl font-mono text-neutral-600 dark:text-neutral-350 mt-4"
          >
            {profile.subTitle}
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 mt-6 max-w-xl leading-relaxed"
          >
            Electrical Engineering student at NIT Hamirpur and a systems builder. I engineer production-ready AI agents, design low-latency Model Context Protocol integration layers, and deploy optimized pipelines.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-medium transition-all shadow-md hover:shadow-lg text-sm"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-neutral-350 hover:border-neutral-900 dark:border-neutral-800 dark:hover:border-neutral-600 text-neutral-700 dark:text-neutral-300 font-medium transition-all text-sm"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center space-x-5 mt-10">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-650 dark:text-neutral-450 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-650 dark:text-neutral-450 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="p-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-650 dark:text-neutral-450 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-all"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side Terminal Visual */}
        <motion.div
          className="lg:col-span-5 w-full"
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
        >
          <div className="w-full rounded-xl border border-neutral-250 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 backdrop-blur-md shadow-2xl overflow-hidden font-mono text-xs text-left">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-250 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/85" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/85" />
                <div className="w-3 h-3 rounded-full bg-green-500/85" />
              </div>
              <span className="text-[10px] text-neutral-450 dark:text-neutral-555 select-none">zsh - ayush@ran-ai-client</span>
              <div className="w-8" />
            </div>
            {/* Terminal Body */}
            <div className="p-5 min-h-[220px] space-y-2.5 overflow-y-auto text-neutral-800 dark:text-neutral-300 select-text selection:bg-cyan-500/20">
              {completedLines.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  {line.startsWith("aks$") ? (
                    <span>
                      <span className="text-violet-600 dark:text-cyan-400 font-bold">aks$</span>{" "}
                      {line.slice(5)}
                    </span>
                  ) : (
                    <span className={line.startsWith("✔") || line.startsWith("🚀") ? "text-emerald-600 dark:text-emerald-400" : ""}>
                      {line}
                    </span>
                  )}
                </div>
              ))}
              {!isDone && (
                <div className="leading-relaxed inline-block">
                  {currentLineText.startsWith("aks$") ? (
                    <span>
                      <span className="text-violet-600 dark:text-cyan-400 font-bold">aks$</span>{" "}
                      {currentLineText.slice(5)}
                    </span>
                  ) : (
                    <span className={currentLineText.startsWith("✔") || currentLineText.startsWith("🚀") ? "text-emerald-600 dark:text-emerald-400" : ""}>
                      {currentLineText}
                    </span>
                  )}
                  <span className="inline-block w-1.5 h-4 bg-violet-600 dark:bg-cyan-400 animate-pulse ml-0.5 align-middle" />
                </div>
              )}
              {isDone && (
                <div className="leading-relaxed">
                  <span className="text-violet-600 dark:text-cyan-400 font-bold">aks$</span>{" "}
                  <span className="inline-block w-1.5 h-4 bg-violet-600 dark:bg-cyan-400 animate-pulse ml-0.5 align-middle" />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-400 cursor-pointer hidden md:flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
      >
        <a href="#about" aria-label="Scroll to About Section">
          <ArrowDown className="w-5 h-5 text-neutral-450 dark:text-neutral-555" />
        </a>
      </motion.div>
    </section>
  );
}
