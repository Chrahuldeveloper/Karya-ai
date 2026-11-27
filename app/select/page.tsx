"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FileText,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";

type RoleCardProps = {
  href: string;
  icon: React.ReactNode;
  badge: string;
  title: string;
  description: string;
  points: string[];
  cta: string;
  accent: "purple" | "fuchsia";
};

function RoleCard({
  href,
  icon,
  badge,
  title,
  description,
  points,
  cta,
  accent,
}: RoleCardProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const glow =
    accent === "purple"
      ? "rgba(168,85,247,0.22)"
      : "rgba(217,70,239,0.22)";

  return (
    <Link
      href={href}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#08080b] p-8 transition duration-300 hover:-translate-y-1.5 hover:border-purple-500/50 hover:shadow-[0_0_80px_-20px_rgba(168,85,247,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30"
    >
      {/* Mouse spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${glow}, transparent 60%)`,
        }}
      />

      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-purple-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-purple-500/30 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
            {icon}
          </div>

          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
            {badge}
          </span>
        </div>

        <h2 className="mt-8 text-3xl font-bold tracking-tight text-white">
          {title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-400">{description}</p>

        <ul className="mt-6 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-3 text-sm text-gray-300">
              <CheckCircle2 size={16} className="shrink-0 text-purple-400" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-1 items-end">
          <div className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/3 px-5 py-3.5 text-sm font-semibold text-white transition duration-300 group-hover:border-transparent group-hover:bg-linear-to-r group-hover:from-purple-600 group-hover:to-fuchsia-500 group-hover:shadow-lg group-hover:shadow-purple-600/30">
            {cta}
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function SelectRolePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-black px-4 py-10 text-white sm:px-8">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[56px_56px]  mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-125 w-225 -translate-x-1/2 rounded-full bg-purple-700/25 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-fuchsia-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-purple-600/15 blur-3xl [animation-delay:1.5s]" />

      {/* Header */}
      <header className="relative z-10 flex w-full max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-fuchsia-500 text-sm font-bold shadow-lg shadow-purple-500/30">
            K
          </div>
          <span className="text-lg font-bold tracking-tight">Karya AI</span>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/3 px-3 py-1.5 text-xs text-gray-400 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          All systems operational
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-200">
          <Sparkles size={13} />
          Employee management, simplified
        </div>

        <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Welcome to
          <br />
          <span className="bg-linear-to-r from-purple-300 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
            Karya AI
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
          One platform for your whole team. Choose how you&apos;d like to
          continue to get started.
        </p>

        {/* Role cards */}
        <div className="mt-14 grid w-full max-w-4xl gap-6 text-left md:grid-cols-2">
          <RoleCard
            href="/admin/login"
            accent="purple"
            icon={<ShieldCheck size={26} />}
            badge="Admin console"
            title="I'm an Admin"
            description="Manage your organization, assign work and keep every project on track from one calm dashboard."
            points={[
              "Review and approve reports",
              "Track projects and team progress",
              "Manage employees and roles",
            ]}
            cta="Continue as Admin"
          />

          <RoleCard
            href="/employee/login"
            accent="fuchsia"
            icon={<UserRound size={26} />}
            badge="Employee portal"
            title="I'm an Employee"
            description="See your tasks, log your hours and send your daily reports without leaving one screen."
            points={[
              "View your assigned work",
              "Submit daily reports in minutes",
              "Follow your projects and deadlines",
            ]}
            cta="Continue as Employee"
          />
        </div>

        {/* Feature strip */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-gray-500">
          <span className="flex items-center gap-2">
            <ClipboardList size={14} className="text-purple-400" />
            Task tracking
          </span>
          <span className="flex items-center gap-2">
            <FileText size={14} className="text-purple-400" />
            Daily reports
          </span>
          <span className="flex items-center gap-2">
            <BarChart3 size={14} className="text-purple-400" />
            Live progress
          </span>
          <span className="flex items-center gap-2">
            <Users size={14} className="text-purple-400" />
            Team workspace
          </span>
        </div>
      </section>

      <footer className="relative z-10 text-xs text-gray-600">
        © 2026 Karya AI. All rights reserved.
      </footer>
    </main>
  );
}