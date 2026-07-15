"use client";

import { motion, Variants, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { ExternalLink, Folder } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { ExpandableCard } from "@/components/ui/expandable-card";
import { useState } from "react";

export function Projects() {
  const [showAll, setShowAll] = useState(false);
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 }
    }
  };

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-neutral-50/50 dark:bg-neutral-900/10">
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
            Projects
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const isExpanded = expandedId === project.title;
              return (
                <motion.div
                  key={project.title}
                  layout={shouldReduceMotion ? false : "position"}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -20 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <ExpandableCard
                    id={project.title}
                    isExpanded={isExpanded}
                    onToggle={() => setExpandedId(isExpanded ? null : project.title)}
                    onCollapse={() => setExpandedId(null)}
                    ariaLabel={`Project: ${project.title}`}
                    collapsedContent={
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <Folder className="w-8 h-8 text-violet-600 dark:text-cyan-400" />
                        </div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                          {project.title}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed mb-3">
                          {project.description.length > 80 ? `${project.description.slice(0, 80)}...` : project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-200/50 dark:border-neutral-800/80">
                          {project.technologies.slice(0, 3).map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono font-medium text-neutral-600 dark:text-neutral-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    }
                    expandedContent={
                      <div>
                        <div className="flex justify-between items-center mb-6">
                          <Folder className="w-10 h-10 text-violet-600 dark:text-cyan-400" />
                          <div className="flex space-x-3 text-neutral-450 dark:text-neutral-500 mr-8">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-neutral-900 dark:hover:text-white p-1 rounded-md transition-colors"
                              aria-label={`View GitHub source code for ${project.title}`}
                            >
                              <GithubIcon className="w-5 h-5" />
                            </a>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-neutral-900 dark:hover:text-white p-1 rounded-md transition-colors"
                                aria-label={`Visit live preview for ${project.title}`}
                              >
                                <ExternalLink className="w-5 h-5" />
                              </a>
                            )}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                          {project.title}
                        </h3>
                        <p className="text-sm text-neutral-650 dark:text-neutral-350 mb-4 leading-relaxed">
                          {project.description}
                        </p>
                        <ul className="space-y-2 mb-6">
                          {project.bullets.map((bullet, bulletIdx) => (
                            <li key={bulletIdx} className="flex items-start text-xs text-neutral-600 dark:text-neutral-450 leading-normal">
                              <span className="text-violet-600 dark:text-cyan-400 mr-2 font-bold font-mono">▸</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/80">
                          {project.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono font-medium text-neutral-650 dark:text-neutral-350"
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
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        {projects.length > 3 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => {
                setShowAll(!showAll);
                setExpandedId(null);
              }}
              className="px-6 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-neutral-600 text-sm font-semibold transition-colors text-neutral-800 dark:text-neutral-200 cursor-pointer focus:outline-none"
            >
              {showAll ? "View Less Projects" : "View More Projects"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
