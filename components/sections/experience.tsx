"use client";

import { motion, Variants, useReducedMotion } from "framer-motion";
import { experiences } from "@/data/experience";
import { educationList } from "@/data/education";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { ExpandableCard } from "@/components/ui/expandable-card";
import { useState } from "react";

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const headingVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const timelineVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 }
    }
  };

  const itemLeftVariants: Variants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col mb-16"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Experience & Education
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </motion.div>

        {/* Central Vertical Timeline */}
        <motion.div
          className="relative border-l-2 border-neutral-200 dark:border-neutral-800 ml-4 md:ml-6 space-y-12"
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Work Experiences */}
          {experiences.map((exp, idx) => {
            const cardId = `exp-${exp.company}`;
            const isExpanded = expandedId === cardId;
            return (
              <motion.div key={cardId} className="relative pl-8 md:pl-10 group" variants={itemLeftVariants}>
                {/* Timeline dot node */}
                <div className="absolute left-0 top-1.5 -translate-x-[50%] z-10 flex items-center justify-center w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-violet-600 dark:text-cyan-400 shadow-sm group-hover:scale-110 group-hover:bg-violet-500/5 group-hover:text-violet-750 dark:group-hover:text-cyan-300 transition-all duration-300">
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Expandable Card Container */}
                <ExpandableCard
                  id={cardId}
                  isExpanded={isExpanded}
                  onToggle={() => setExpandedId(isExpanded ? null : cardId)}
                  onCollapse={() => setExpandedId(null)}
                  ariaLabel={`Work Experience: ${exp.role} at ${exp.company}`}
                  collapsedContent={
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-md font-bold text-neutral-900 dark:text-white">
                            {exp.role}
                          </h3>
                          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                            {exp.company}
                          </p>
                        </div>
                        <div className="text-right text-[10px] font-mono text-neutral-450 dark:text-neutral-500">
                          {exp.startDate} – {exp.endDate}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed mb-3">
                        {exp.bullets[0].length > 80 ? `${exp.bullets[0].slice(0, 80)}...` : exp.bullets[0]}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-800/80">
                        {exp.technologies.slice(0, 3).map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className="px-2 py-0.5 rounded bg-violet-500/5 border border-violet-500/10 text-[9px] font-mono font-medium text-violet-600 dark:text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  }
                  expandedContent={
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-col text-right text-xs font-mono text-neutral-455 dark:text-neutral-500 gap-1.5 mr-8">
                          <span className="flex items-center justify-end space-x-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{exp.startDate} – {exp.endDate}</span>
                          </span>
                          <span className="flex items-center justify-end space-x-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{exp.location}</span>
                          </span>
                        </div>
                      </div>

                      {/* Bullets List */}
                      <ul className="space-y-2 mb-6">
                        {exp.bullets.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start text-sm text-neutral-600 dark:text-neutral-450 leading-relaxed">
                            <span className="text-violet-600 dark:text-cyan-400 mr-2 font-bold font-mono">▪</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies List */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/80">
                        {exp.technologies.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className="px-2.5 py-1 rounded-md bg-violet-500/5 border border-violet-500/10 text-[10px] font-mono font-medium text-violet-600 dark:text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  }
                />
              </motion.div>
            );
          })}

          {/* Education Milestone */}
          {educationList.map((edu, idx) => (
            <motion.div key={`edu-${idx}`} className="relative pl-8 md:pl-10 group" variants={itemLeftVariants}>
              {/* Timeline dot node */}
              <div className="absolute left-0 top-1.5 -translate-x-[50%] z-10 flex items-center justify-center w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-emerald-600 dark:text-emerald-400 shadow-sm group-hover:scale-110 group-hover:bg-emerald-500/5 transition-all duration-300">
                <GraduationCap className="w-4 h-4" />
              </div>

              {/* Static Card Container styled identically to collapsed ExpandableCard */}
              <div className="p-6 rounded-xl border bg-neutral-50/60 dark:bg-white/5 backdrop-blur-md border-neutral-200/80 dark:border-white/10 shadow-sm text-left">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-neutral-750 dark:text-neutral-300">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="flex flex-col text-right text-xs font-mono text-neutral-450 dark:text-neutral-550 gap-1.5">
                    <span className="flex items-center justify-end space-x-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.startDate} – {edu.endDate}</span>
                    </span>
                    <span className="flex items-center justify-end space-x-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
