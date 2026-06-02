"use client";

import { motion } from "framer-motion";

export default function HeroTile() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
      }}
      className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-cyan-950/30 p-6"
    >
      <h2 className="text-4xl font-bold text-white">
        Welcome back, Haifa 👋
      </h2>

      <p className="mt-4 text-lg text-orange-400">
        🔥 27 Day Learning Streak
      </p>

      <div className="mt-6 h-2 w-40 rounded-full bg-zinc-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "75%" }}
          transition={{ duration: 1 }}
          className="h-2 rounded-full bg-orange-500"
        />
      </div>
    </motion.article>
  );
}