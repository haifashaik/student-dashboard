"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Courses",
    icon: BookOpen,
  },
  {
    name: "Analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] =
    useState("Dashboard");

  return (
    <nav className="hidden md:flex w-64 flex-col border-r border-zinc-800 bg-zinc-950 p-6">
      <h2 className="text-xl font-bold text-white">
        LearnX
      </h2>

      <ul className="mt-8 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.name}>
              <button
                onClick={() =>
                  setActive(item.name)
                }
                className="relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-zinc-300"
              >
                {active === item.name && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 rounded-xl bg-cyan-500/10 border border-cyan-500/20"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  />
                )}

                <Icon className="relative z-10 h-5 w-5" />

                <span className="relative z-10">
                  {item.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}