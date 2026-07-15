"use client";

import { motion, Variants, useReducedMotion } from "framer-motion";
import { certificates } from "@/data/certificates";
import { Award, ExternalLink } from "lucide-react";

export function Certificates() {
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

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="certificates" className="py-20 relative bg-neutral-50/50 dark:bg-neutral-900/10">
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
            Certifications
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {certificates.map((cert, idx) => {
            const hasVerification = cert.verificationUrl && cert.verificationUrl !== "#" && cert.verificationUrl.trim() !== "";
            return (
              <motion.div
                key={idx}
                className="group p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-violet-500/20 dark:hover:border-cyan-500/20 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
                variants={itemVariants}
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="w-8 h-8 text-violet-600 dark:text-cyan-400 group-hover:rotate-6 transition-transform" />
                    <span className="text-xs font-mono font-bold tracking-wider text-neutral-450 dark:text-neutral-500 uppercase">
                      {cert.issuer}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white leading-snug min-h-[40px] group-hover:text-violet-600 dark:group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between mt-6 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono">
                  <span className="text-neutral-450 dark:text-neutral-500">{cert.issueDate}</span>
                  {hasVerification ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-600 dark:text-cyan-400 inline-flex items-center space-x-1 font-semibold hover:underline"
                      aria-label={`View certification for ${cert.title}`}
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center space-x-1 font-semibold cursor-default">
                      <span>Verified</span>
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
