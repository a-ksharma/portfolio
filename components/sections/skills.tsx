"use client";

import { motion, Variants, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/skills";

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const headingVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const progressBarVariants: Variants = {
    hidden: { scaleX: 0 },
    visible: (percentage: number) => ({
      scaleX: percentage / 100,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 1.2, ease: "easeOut" as const }
    })
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col mb-12"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Skills & Stack
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 backdrop-blur-sm"
              variants={cardVariants}
            >
              <h3 className="text-base font-bold tracking-wider text-neutral-850 dark:text-neutral-200 uppercase font-mono border-b border-neutral-100 dark:border-neutral-805 pb-3 mb-5">
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-neutral-700 dark:text-neutral-355 font-medium">{skill.name}</span>
                      <span className="text-neutral-450 dark:text-neutral-500">{skill.percentage}%</span>
                    </div>
                    {/* Progress Bar Track */}
                    <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-500 dark:to-cyan-400 rounded-full"
                        variants={progressBarVariants}
                        custom={skill.percentage}
                        style={{ transformOrigin: "left" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
