"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ArrowRight, Star, CheckCircle, Zap, Shield, BarChart2, Globe, Bell, ChevronRight, Sparkles, Eye, Clock, Target } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 42000, arr: 504000, churn: 1.2 },
  { month: "Feb", mrr: 47500, arr: 570000, churn: 1.0 },
  { month: "Mar", mrr: 51200, arr: 614400, churn: 0.9 },
  { month: "Apr", mrr: 55800, arr: 669600, churn: 1.1 },
  { month: "May", mrr: 61400, arr: 736800, churn: 0.8 },
  { month: "Jun", mrr: 68900, arr: 826800, churn: 0.7 },
  { month: "Jul", mrr: 74200, arr: 890400, churn: 0.9 },
  { month: "Aug", mrr: 81500, arr: 978000, churn: 0.6 },
  { month: "Sep", mrr: 88300, arr: 1059600, churn: 0.7 },
  { month: "Oct", mrr: 94700, arr: 1136400, churn: 0.5 },
  { month: "Nov", mrr: 102100, arr: 1225200, churn: 0.6 },
  { month: "Dec", mrr: 109800, arr: 1317600, churn: 0.4 },
];

const userGrowthData = [
  { week: "W1", active: 1240, new: 320, churned: 45 },
  { week: "W2", active: 1480, new: 290, churned: 50 },
  { week: "W3", active: 1620, new: 410, churned: 38 },
  { week: "W4", active: 1890, new: 380, churned: 42 },
  { week: "W5", active: 2100, new: 450, churned: 35 },
  { week: "W6", active: 2380, new: 520, churned: 40 },
  { week: "W7", active: 2640, new: 490, churned: 30 },
  { week: "W8", active: 2910, new: 560, churned: 28 },
];

const trafficSources = [
  { name: "Organic Search", value: 38, color: "#6366f1" },
  { name: "Direct", value: 24, color: "#22d3ee" },
  { name: "Referral", value: 18, color: "#a78bfa" },
  { name: "Social", value: 12, color: "#34d399" },
  { name: "Paid Ads", value: 8, color: "#fb923c" },
];

const conversionData = [
  { stage: "Visitors", count: 48200 },
  { stage: "Sign-ups", count: 9640 },
  { stage: "Activated", count: 5780 },
  { stage: "Paying", count: 2890 },
  { stage: "Retained", count: 2310 },
];

const kpiCards = [
  {
    label: "Monthly Recurring Revenue",
    value: "$109,800",
    change: "+14.9%",
    positive: true,
    icon: DollarSign,
    sub: "vs last month",
    color: "from-indigo-500/20 to-indigo-500/5",
    accent: "text-indigo-400",
    glow: "shadow-[0_0_24px_rgba(99,102,241,0.15)]",
  },
  {
    label: "Active Users",
    value: "29,104",
    change: "+10.2%",
    positive: true,
    icon: Users,
    sub: "vs last month",
    color: "from-cyan-500/20 to-cyan-500/5",
    accent: "text-cyan-400",
    glow: "shadow-[0_0_24px_rgba(34,211,238,0.15)]",
  },
  {
    label: "Avg. Session Duration",
    value: "8m 42s",
    change: "+2.1%",
    positive: true,
    icon: Clock,
    sub: "vs last month",
    color: "from-violet-500/20 to-violet-500/5",
    accent: "text-violet-400",
    glow: "shadow-[0_0_24px_rgba(167,139,250,0.15)]",
  },
  {
    label: "Churn Rate",
    value: "0.4%",
    change: "-0.2pp",
    positive: true,
    icon: TrendingDown,
    sub: "vs last month",
    color: "from-emerald-500/20 to-emerald-500/5",
    accent: "text-emerald-400",
    glow: "shadow-[0_0_24px_rgba(52,211,153,0.15)]",
  },
];

const features = [
  {
    icon: Activity,
    title: "Real-Time Event Streaming",
    desc: "Every click, conversion, and session captured the moment it happens. Sub-second latency across all your data pipelines.",
    tag: "Core",
  },
  {
    icon: BarChart2,
    title: "Revenue Intelligence",
    desc: "MRR, ARR, LTV, and cohort analysis in one view. Spot expansion opportunities before your competitors do.",
    tag: "Revenue",
  },
  {
    icon: Users,
    title: "User Behavior Funnels",
    desc: "Visualize every step from sign-up to power user. Identify drop-off points and fix them with precision.",
    tag: "Growth",
  },
  {
    icon: Globe,
    title: "Multi-Source Attribution",
    desc: "Unify data from 80+ integrations. Know exactly which channels drive your highest-value customers.",
    tag: "Attribution",
  },
  {
    icon: Bell,
    title: "Intelligent Alerting",
    desc: "Set anomaly thresholds and get Slack or email alerts the moment a metric moves outside expected bounds.",
    tag: "Alerts",
  },
  {
    icon: Shield,
    title: "SOC 2 Type II Certified",
    desc: "Enterprise-grade security with end-to-end encryption, role-based access, and full audit trails.",
    tag: "Security",
  },
];

const testimonials = [
  {
    quote: "Pulse replaced four separate tools for us. Our team now spends 80% less time pulling reports and 80% more time acting on them.",
    author: "Sarah Chen",
    role: "Head of Growth",
    company: "Luma Cloud",
    avatar: "/images/sarah-chen-head-of-growth.jpg",
    stars: 5,
  },
  {
    quote: "The revenue intelligence dashboard is genuinely the best I have seen. We caught a churn spike three days early and saved $40k in ARR.",
    author: "Marcus Webb",
    role: "CEO",
    company: "Stackform",
    avatar: "/images/marcus-webb-ceo-saas.jpg",
    stars: 5,
  },
  {
    quote: "Setup took 20 minutes. The funnel analysis alone justified the entire subscription in the first week.",
    author: "Priya Nair",
    role: "Product Lead",
    company: "Orbit HQ",
    avatar: "/images/priya-nair-product-lead.jpg",
    stars: 5,
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    description: "Perfect for early-stage SaaS teams getting their first analytics foundation in place.",
    features: [
      "Up to 10,000 tracked users",
      "Core MRR and ARR dashboards",
      "7-day data retention",
      "3 team seats",
      "Email support",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    description: "For scaling teams that need deeper funnel analysis, attribution, and real-time alerts.",
    features: [
      "Up to 100,000 tracked users",
      "Full revenue intelligence suite",
      "90-day data retention",
      "Unlimited team seats",
      "Slack and email alerts",
      "Multi-source attribution",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure, SSO, custom SLAs, and a dedicated customer success manager.",
    features: [
      "Unlimited tracked users",
      "Unlimited data retention",
      "Custom integrations",
      "SSO and SAML",
      "SOC 2 audit reports",
      "Dedicated CSM",
      "99.99% uptime SLA",
    ],
    highlighted: false,
    cta: "Talk to Sales",
  },
];

const integrations = [
  "Stripe", "Segment", "HubSpot", "Salesforce", "Intercom",
  "Mixpanel", "Slack", "Zapier", "Amplitude", "Notion",
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <p className="text-xs text-slate-400 mb-1.5">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name === "mrr" || entry.name === "arr"
            ? `$${(entry.value ?? 0).toLocaleString()}`
            : (entry.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"mrr" | "users">("mrr");

  const motionProps = (variants: Variants) =>
    shouldReduce
      ? {}
      : { variants, initial: "hidden" as const, whileInView: "visible" as const, viewport: { once: true, margin: "-80px" } };

  return (
    <main className="bg-[#0f172a] text-white overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-violet-600/8 rounded-full blur-[80px]" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={shouldReduce ? undefined : staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Now with AI-powered anomaly detection
              </motion.div>

              <motion.h1
                variants={shouldReduce ? undefined : fadeInUp}
                className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-balance mb-6"
              >
                Analytics built for{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                  SaaS velocity
                </span>
              </motion.h1>

              <motion.p
                variants={shouldReduce ? undefined : fadeInUp}
                className="text-lg text-slate-400 leading-relaxed max-w-lg mb-8 text-pretty"
              >
                {APP_DESCRIPTION}
              </motion.p>

              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="flex flex-wrap gap-3 mb-10">
                <Link
                  href="#dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(99,102,241,0.4)] hover:shadow-[0_0_36px_rgba(99,102,241,0.6)] hover:-translate-y-0.5"
                >
                  <Zap className="w-4 h-4" />
                  Start Free — No Card Needed
                </Link>
                <Link
                  href="#analytics"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Eye className="w-4 h-4" />
                  See Live Demo
                </Link>
              </motion.div>

              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="flex items-center gap-6 text-sm text-slate-500">
                {["SOC 2 Certified", "GDPR Ready", "99.99% Uptime"].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: mini dashboard preview */}
            <motion.div
              variants={shouldReduce ? undefined : scaleIn}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <div className="relative rounded-2xl bg-[#1e293b]/80 border border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_32px_80px_-16px_rgba(0,0,0,0.6)] overflow-hidden backdrop-blur-sm">
                {/* Fake window chrome */}
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/8 bg-white/3">
                  <span className="w-3 h-3 rounded-full bg-red-400/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <span className="w-3 h-3 rounded-full bg-green-400/60" />
                  <span className="ml-3 text-xs text-slate-500 font-mono">pulse.app/dashboard</span>
                </div>

                <div className="p-5">
                  {/* Stat row */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {[
                      { label: "MRR", value: "$109.8k", up: true },
                      { label: "Users", value: "29,104", up: true },
                      { label: "Churn", value: "0.4%", up: false },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl bg-white/5 border border-white/8 p-3">
                        <p className="text-[10px] text-slate-500 mb-1">{s.label}</p>
                        <p className="text-sm font-bold text-white">{s.value}</p>
                        <p className={`text-[10px] mt-0.5 ${s.up ? "text-emerald-400" : "text-emerald-400"}`}>
                          {s.up ? "↑" : "↓"} trending
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Mini chart */}
                  <div className="rounded-xl bg-white/3 border border-white/8 p-3">
                    <p className="text-[10px] text-slate-500 mb-3">MRR Growth — 2024</p>
                    <ResponsiveContainer width="100%" height={100}>
                      <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2} fill="url(#heroGrad)" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={shouldReduce ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-6 bg-[#1e293b] border border-white/10 rounded-xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex items-center gap-2.5"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">ARR this year</p>
                  <p className="text-sm font-bold text-white">$1.32M</p>
                </div>
              </motion.div>

              <motion.div
                animate={shouldReduce ? {} : { y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-4 bg-[#1e293b] border border-white/10 rounded-xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex items-center gap-2.5"
              >
                <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <Users className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">New users today</p>
                  <p className="text-sm font-bold text-white">+847</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Social proof strip */}
          <motion.div
            {...motionProps(fadeIn)}
            className="mt-20 pt-10 border-t border-white/8 flex flex-wrap items-center gap-6 justify-between"
          >
            <p className="text-sm text-slate-500">Trusted by 2,400+ SaaS teams worldwide</p>
            <div className="flex flex-wrap gap-6 items-center">
              {["Luma Cloud", "Stackform", "Orbit HQ", "Vanta", "Draftbit"].map((co) => (
                <span key={co} className="text-sm font-semibold text-slate-600 hover:text-slate-400 transition-colors duration-200 cursor-default">
                  {co}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Dashboard / KPI Section ──────────────────────────────────────── */}
      <section id="dashboard" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-14">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Live Dashboard</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
              Every metric that matters, in one place
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              From MRR to session depth, Pulse surfaces the numbers your team needs to make confident decisions every day.
            </p>
          </motion.div>

          {/* KPI Cards */}
          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            {kpiCards.map((card) => (
              <motion.div
                key={card.label}
                variants={shouldReduce ? undefined : scaleIn}
                whileHover={shouldReduce ? {} : { y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl bg-gradient-to-br ${card.color} border border-white/10 p-5 ${card.glow} cursor-default`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center ${card.accent}`}>
                    <card.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-white/8 ${card.positive ? "text-emerald-400" : "text-red-400"}`}>
                    {card.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{card.value}</p>
                <p className="text-xs text-slate-500">{card.label}</p>
                <p className="text-[10px] text-slate-600 mt-0.5">{card.sub}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Main chart area */}
          <motion.div
            {...motionProps(fadeInUp)}
            className="rounded-2xl bg-[#1e293b]/60 border border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-8px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            {/* Tab bar */}
            <div className="flex items-center gap-1 p-4 border-b border-white/8">
              {(["mrr", "users"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.4)]"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab === "mrr" ? "Revenue Growth" : "User Growth"}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-2 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                Live data
              </div>
            </div>

            <div className="p-6">
              {activeTab === "mrr" ? (
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="arrGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2.5} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={userGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="active" fill="#6366f1" radius={[4, 4, 0, 0]} opacity={0.85} />
                    <Bar dataKey="new" fill="#22d3ee" radius={[4, 4, 0, 0]} opacity={0.7} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Analytics Deep-Dive ──────────────────────────────────────────── */}
      <section id="analytics" className="py-24 md:py-32 bg-[#0a1120] relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps(fadeInUp)} className="mb-14">
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-3">Analytics Suite</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4 max-w-2xl">
              Depth that turns data into decisions
            </h2>
            <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
              Go beyond vanity metrics. Pulse gives you the full picture — from traffic source to paid conversion to long-term retention.
            </p>
          </motion.div>

          {/* Two-column charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Traffic sources pie */}
            <motion.div
              {...motionProps(slideInLeft)}
              className="rounded-2xl bg-[#1e293b]/60 border border-white/10 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-8px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-base font-semibold text-white mb-1">Traffic Sources</h3>
              <p className="text-xs text-slate-500 mb-6">Last 30 days — all channels</p>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width={160} height={160}>
                  <PieChart>
                    <Pie data={trafficSources} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                      {trafficSources.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2.5">
                  {trafficSources.map((s) => (
                    <div key={s.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                        <span className="text-xs text-slate-400">{s.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-white">{s.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Conversion funnel */}
            <motion.div
              {...motionProps(slideInRight)}
              className="rounded-2xl bg-[#1e293b]/60 border border-white/10 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-8px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-base font-semibold text-white mb-1">Conversion Funnel</h3>
              <p className="text-xs text-slate-500 mb-6">Visitor to retained customer</p>
              <div className="space-y-3">
                {conversionData.map((stage, i) => {
                  const pct = Math.round((stage.count / (conversionData[0]?.count ?? 1)) * 100);
                  return (
                    <div key={stage.stage}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-slate-400">{stage.stage}</span>
                        <span className="text-xs font-semibold text-white">{(stage.count ?? 0).toLocaleString()}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, #6366f1, #22d3ee)` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Full-width retention line chart */}
          <motion.div
            {...motionProps(fadeInUp)}
            className="rounded-2xl bg-[#1e293b]/60 border border-white/10 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-8px_rgba(0,0,0,0.4)]"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-base font-semibold text-white mb-1">Churn Rate Trend</h3>
                <p className="text-xs text-slate-500">Monthly churn % — 2024</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Down 67% YoY
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 2]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="churn" stroke="#34d399" strokeWidth={2.5} dot={{ fill: "#34d399", r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </section>

      {/* ── Features Grid ────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Platform Features</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
              Everything your SaaS team needs
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Pulse is purpose-built for subscription businesses. No generic BI tool configuration required.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={shouldReduce ? undefined : fadeInUp}
                whileHover={shouldReduce ? {} : { y: -4, transition: { duration: 0.2 } }}
                className={`group relative rounded-2xl bg-[#1e293b]/60 border border-white/10 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-indigo-500/30 hover:shadow-[0_0_32px_rgba(99,102,241,0.1)] transition-all duration-300 ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors duration-300">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-white/5 text-slate-500">{f.tag}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Integrations strip */}
          <motion.div {...motionProps(fadeInUp)} className="mt-16 rounded-2xl bg-[#1e293b]/40 border border-white/8 p-8">
            <p className="text-center text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
              Connects with your existing stack
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {integrations.map((name) => (
                <span
                  key={name}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/8 text-sm text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-default"
                >
                  {name}
                </span>
              ))}
              <span className="px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-sm text-indigo-400">
                +70 more
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0a1120] relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-14">
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">Customer Stories</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
              Teams that ship faster with Pulse
            </h2>
          </motion.div>

          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.author}
                variants={shouldReduce ? undefined : scaleIn}
                whileHover={shouldReduce ? {} : { y: -4, transition: { duration: 0.2 } }}
                className="rounded-2xl bg-[#1e293b]/60 border border-white/10 p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-violet-500/20 transition-all duration-300"
              >
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role} at {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white/8"
          >
            {[
              { value: "2,400+", label: "SaaS teams" },
              { value: "$4.2B", label: "Revenue tracked" },
              { value: "99.99%", label: "Uptime SLA" },
              { value: "< 1s", label: "Data latency" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={shouldReduce ? undefined : fadeInUp} className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-14">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
              Simple pricing, serious results
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
              Start free for 14 days. No credit card required. Cancel any time.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.name}
                variants={shouldReduce ? undefined : scaleIn}
                whileHover={shouldReduce ? {} : { y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl border p-7 transition-all duration-300 ${
                  tier.highlighted
                    ? "bg-indigo-600/10 border-indigo-500/40 shadow-[0_0_48px_rgba(99,102,241,0.2)]"
                    : "bg-[#1e293b]/60 border-white/10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-[0_0_16px_rgba(99,102,241,0.5)]">
                    Most Popular
                  </div>
                )}
                <h3 className="text-base font-semibold text-white mb-1">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {tier.period && <span className="text-slate-500 text-sm">{tier.period}</span>}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{tier.description}</p>
                <ul className="space-y-2.5 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#dashboard"
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    tier.highlighted
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_32px_rgba(99,102,241,0.6)]"
                      : "bg-white/8 hover:bg-white/12 text-white border border-white/10"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── About / CTA ──────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 bg-[#0a1120] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/8 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={shouldReduce ? undefined : fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
              <Target className="w-3.5 h-3.5" />
              Built for modern SaaS teams
            </motion.div>

            <motion.h2
              variants={shouldReduce ? undefined : fadeInUp}
              className="text-4xl sm:text-6xl font-bold tracking-tight text-balance mb-6 leading-[1.08]"
            >
              Stop guessing.{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Start knowing.
              </span>
            </motion.h2>

            <motion.p
              variants={shouldReduce ? undefined : fadeInUp}
              className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10 text-pretty"
            >
              Pulse was founded by SaaS operators who were tired of stitching together spreadsheets, BI tools, and gut feelings. We built the dashboard we always wished existed.
            </motion.p>

            <motion.div variants={shouldReduce ? undefined : fadeInUp} className="flex flex-wrap gap-4 justify-center">
              <Link
                href="#dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base transition-all duration-300 shadow-[0_0_32px_rgba(99,102,241,0.4)] hover:shadow-[0_0_48px_rgba(99,102,241,0.6)] hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" />
                Get Started Free
              </Link>
              <Link
                href="#analytics"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore the Platform
                <ChevronRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.p variants={shouldReduce ? undefined : fadeInUp} className="mt-6 text-sm text-slate-600">
              14-day free trial. No credit card. Cancel any time.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}