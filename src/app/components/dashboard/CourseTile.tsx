"use client";

import { motion } from "framer-motion";
import {
  Code,
  Rocket,
  Database,
  Network,
} from "lucide-react";

interface CourseTileProps {
  title: string;
  progress: number;
  iconName: string;
}

const icons = {
  Code,
  Rocket,
  Database,
  Network,
};

export default function CourseTile({
  title,
  progress,
  iconName,
}: CourseTileProps) {
  const Icon =
    icons[iconName as keyof typeof icons] || Code;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-zinc-800
        bg-gradient-to-br
        from-zinc-900
        to-zinc-950
        p-6
        hover:border-cyan-500
        hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]
      "
    >
      {/* Background Mesh */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-cyan-500/5
          via-purple-500/5
          to-transparent
          pointer-events-none
        "
      />

      {/* Content */}
      <div className="relative z-10">
        <Icon className="mb-4 h-8 w-8 text-cyan-400" />

        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            className="h-full rounded-full bg-cyan-500"
          />
        </div>

        <p className="mt-2 text-sm text-zinc-400">
          {progress}% Complete
        </p>
      </div>
    </motion.article>
  );
}