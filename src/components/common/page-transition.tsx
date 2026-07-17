"use client";

import { motion } from "framer-motion";

import { MOTION } from "@/constants";
import type { BaseComponentProps } from "@/types";

export function PageTransition({ children, className }: BaseComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION.base, ease: MOTION.easeOut }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
