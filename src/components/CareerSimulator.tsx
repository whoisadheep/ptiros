"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Scale,
  Palette,
  Stethoscope,
  TrendingUp,
  Film,
  ArrowRight,
  Clock,
  Zap,
  ShieldCheck,
  ChevronRight,
  GraduationCap,
  Briefcase,
  Compass,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { SIMULATOR_CATALOG } from "@/data/simulatorCatalog";

const EASE_CURVE = [0.22, 1, 0.36, 1] as const;

const TRACK_ICONS: Record<string, LucideIcon> = {
  "ai-robotics": Cpu,
  "corporate-law": Scale,
  "ux-design": Palette,
  medicine: Stethoscope,
  finance: TrendingUp,
  media: Film,
};

export default function CareerSimulator() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(SIMULATOR_CATALOG[0].id);
  const activeTrack =
    SIMULATOR_CATALOG.find((t) => t.id === activeId) || SIMULATOR_CATALOG[0];
  const ActiveIcon = TRACK_ICONS[activeTrack.id] || Cpu;

  return (
    <section
      id="simulator"
      className="relative overflow-hidden bg-stone-50/50 py-20 sm:py-28 border-t border-stone-200/60"
      aria-label="Virtual Career Simulator Preview"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.18, 0.32, 0.18], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[640px] rounded-full bg-gradient-to-b from-orange-200/25 via-amber-100/15 to-transparent blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_CURVE }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-3.5 py-1 text-xs font-semibold text-stone-700 shadow-2xs">
            <GraduationCap className="h-3.5 w-3.5 text-orange-700" />
            Home Preview • 6 Flagship Career Tracks
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-stone-950 leading-tight tracking-tight">
            Test-Drive Your{" "}
            <span className="text-orange-700">Dream Career</span> First.
          </h2>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-stone-600">
            Select a career track below to preview a real 3-minute workplace mission. Visit the
            dedicated Simulator Hub to search, filter by stream, and complete all missions.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-stone-600">
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-stone-200 shadow-2xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              100% Free Interactive Labs
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-stone-200 shadow-2xs">
              <GraduationCap className="h-3.5 w-3.5 text-stone-500" />
              NEP 2020 Experiential Format
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-stone-200 shadow-2xs">
              <Zap className="h-3.5 w-3.5 text-orange-600" />
              Instant Fit Score &amp; Certificate
            </span>
          </div>
        </motion.div>

        {/* Interactive Preview Console (Distinct from full /simulator directory) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_CURVE, delay: 0.08 }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Left Column: Compact 6-Track Selector List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {SIMULATOR_CATALOG.map((track) => {
              const Icon = TRACK_ICONS[track.id] || Cpu;
              const isActive = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`relative flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors cursor-pointer border ${
                    isActive
                      ? "border-orange-300 bg-white text-stone-950 shadow-sm"
                      : "border-stone-200/80 bg-white/60 text-stone-600 hover:bg-white hover:border-stone-300"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="homeSimActiveBar"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-orange-600"
                    />
                  )}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "bg-orange-50 border-orange-200 text-orange-700"
                          : "bg-stone-100 border-stone-200/70 text-stone-600"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">
                        {track.code} • {track.categoryLabel}
                      </span>
                      <span className="block text-sm font-display font-bold truncate">
                        {track.title}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isActive ? "text-orange-600 translate-x-0.5" : "text-stone-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Animated Live Mission Spotlight Card (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 lg:p-10 text-white shadow-sm flex flex-col justify-between">
              {/* Ambient Glow */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.16, 0.3, 0.16], scale: [1, 1.1, 1] }
                }
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-orange-500/20 blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_CURVE }}
                  className="relative z-10 flex flex-col h-full justify-between gap-6"
                >
                  <div className="space-y-5">
                    {/* Top Meta Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                        <ActiveIcon className="h-3.5 w-3.5" />
                        <span>
                          {activeTrack.code} • {activeTrack.difficulty}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-stone-200 font-semibold">
                          <Clock className="h-3 w-3 text-orange-400" />
                          {activeTrack.duration}
                        </span>
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 text-emerald-300 font-bold">
                          {activeTrack.salaryRange}
                        </span>
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                        {activeTrack.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-stone-300">
                        {activeTrack.tagline}
                      </p>
                    </div>

                    {/* Live Scenario Box */}
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-orange-300">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span>{activeTrack.companyRole}</span>
                        <span className="text-stone-500">•</span>
                        <span className="text-stone-400">{activeTrack.companyName}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        {activeTrack.workplaceBrief}
                      </p>
                    </div>

                    {/* Stream & Exam Basis */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                          Recommended Stream
                        </p>
                        <p className="font-semibold text-stone-200">
                          {activeTrack.recommendedStreams[0]}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                          Key Entrance Exams
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeTrack.keyExams.slice(0, 2).map((exam) => (
                            <span
                              key={exam}
                              className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-stone-200"
                            >
                              {exam}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-3">
                    <Link
                      href={`/simulator?track=${activeTrack.id}`}
                      className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-bold text-white transition active:scale-[0.99]"
                    >
                      <span>Launch {activeTrack.code} ({activeTrack.missionsCount} Missions)</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <Link
                      href="/simulator"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 px-4 py-3 text-xs font-bold text-stone-200 transition whitespace-nowrap"
                    >
                      <Compass className="h-3.5 w-3.5 text-orange-300" />
                      <span>Full Hub &amp; Filters</span>
                    </Link>
                  </div>

                  <p className="text-[10px] text-stone-400 -mt-3">
                    Salary ranges are indicative Indian market benchmarks across entry to mid-senior roles.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
