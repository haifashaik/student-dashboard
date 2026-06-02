"use client";

import { motion } from "framer-motion";

export default function ActivityTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.4,
        duration: 0.5,
      }}
      whileHover={{ scale: 1.02 }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 hover:border-cyan-500 hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]"
    >
      <h3 className="mb-4 text-lg font-semibold text-white">
        Activity
      </h3>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: index * 0.02,
            }}
            className="h-4 w-4 rounded bg-cyan-500/60"
          />
        ))}
      </div>
    </motion.article>
  );
}