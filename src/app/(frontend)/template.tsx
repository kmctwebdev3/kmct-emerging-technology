"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Root Frontend Route Transition Template.
 * Next.js automatically creates a fresh instance of this component on every page navigation,
 * providing seamless entrance and page-to-page transition animations across all routes.
 */
export default function FrontendTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex-1 w-full"
    >
      {children}
    </motion.div>
  );
}
