"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Bell,
  CircleDollarSign,
  CreditCard,
  Filter,
  LayoutDashboard,
  LineChart,
  Menu,
  Receipt,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";

type Timeframe = "weekly" | "monthly";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/", active: true },
  { icon: LineChart, label: "Analytics", href: "#analytics" },
  { icon: Receipt, label: "Receipts", href: "/receipt-scanner" },
  { icon: CreditCard, label: "Cards", href: "#cards" },
  { icon: Settings, label: "Settings", href: "#settings" },
];

const overviewStats = [
  {
    title: "Total Balance",
    value: "$48,920.24",
    trend: "+4.2%",
    accent: "from-[#6b8bff] via-[#70e2ff] to-[#5d6bff]",
    icon: Sparkles,
  },
  {
    title: "Monthly Spending",
    value: "$5,780.50",
    trend: "-2.8%",
    accent: "from-[#70e2ff] to-[#5cf4d4]",
    icon: TrendingUp,
  },
  {
    title: "AI-Predicted Next Month",
    value: "$6,120.00",
    trend: "+5.9%",
    accent: "from-[#a775ff] to-[#70e2ff]",
    icon: LineChart,
  },
  {
    title: "Wallet Balance",
    value: "$1,340.00",
    trend: "Add Money",
    accent: "from-[#5d6bff] to-[#2fd8ff]",
    icon: Wallet,
    cta: true,
  },
];

const barChartData: Record<Timeframe, { name: string; spending: number }[]> = {
  weekly: [
    { name: "Mon", spending: 620 },
    { name: "Tue", spending: 540 },
    { name: "Wed", spending: 760 },
    { name: "Thu", spending: 690 },
    { name: "Fri", spending: 820 },
    { name: "Sat", spending: 480 },
    { name: "Sun", spending: 530 },
  ],
  monthly: [
    { name: "Jan", spending: 4200 },
    { name: "Feb", spending: 3950 },
    { name: "Mar", spending: 5100 },
    { name: "Apr", spending: 4700 },
    { name: "May", spending: 5400 },
    { name: "Jun", spending: 5780 },
  ],
};

const pieBreakdown = [
  { name: "Food & Dining", value: 32, color: "#6b8bff" },
  { name: "Bills & Utilities", value: 24, color: "#5cf4d4" },
  { name: "Travel", value: 18, color: "#70e2ff" },
  { name: "Shopping", value: 14, color: "#b48bff" },
  { name: "Other", value: 12, color: "#7f8cff" },
];

const recentTransactions = [
  {
    date: "Mar 21, 2025",
    description: "Blue Bottle Coffee",
    category: "Food & Dining",
    amount: -12.5,
    method: "VISA ·· 4821",
  },
  {
    date: "Mar 21, 2025",
    description: "Uplift Fitness",
    category: "Health",
    amount: -59.99,
    method: "Mastercard ·· 1394",
  },
  {
    date: "Mar 20, 2025",
    description: "Uber Ride",
    category: "Travel",
    amount: -18.45,
    method: "VISA ·· 4821",
  },
  {
    date: "Mar 20, 2025",
    description: "Stripe Payout",
    category: "Income",
    amount: 1120,
    method: "Stripe Connect",
  },
  {
    date: "Mar 19, 2025",
    description: "Notion Subscription",
    category: "Bills & Utilities",
    amount: -15,
    method: "Amex ·· 9908",
  },
];

const cards = [
  {
    name: "NexPay Metallic",
    number: "**** 4821",
    balance: 5620.21,
    limit: 8000,
    gradient: "from-[#6b8bff] via-[#70e2ff] to-[#5cf4d4]",
  },
  {
    name: "Voyage Platinum",
    number: "**** 9908",
    balance: 3120.67,
    limit: 9000,
    gradient: "from-[#b48bff] via-[#7f8cff] to-[#5d6bff]",
  },
  {
    name: "Pulse Infinite",
    number: "**** 1394",
    balance: 1480.32,
    limit: 5000,
    gradient: "from-[#5cf4d4] via-[#70e2ff] to-[#6b8bff]",
  },
];

const aiInsights = [
  "You spent 15% more on Food this month compared to February.",
  "Recurring subscriptions renew between Mar 25 - Mar 29. Consider consolidating payments.",
  "AI suggests moving $420 from wallet to high-yield savings to optimize idle balance.",
];

const glassCard =
  "bg-white/10 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(10,12,31,0.35)] rounded-3xl";

const neonBorder =
  "relative before:absolute before:-inset-[1px] before:rounded-[inherit] before:bg-gradient-to-br before:from-white/40 before:via-white/5 before:to-transparent before:opacity-80 before:content-['']";

export default function HomePage() {
  const [timeframe, setTimeframe] = useState<Timeframe>("weekly");
  const barData = useMemo(() => barChartData[timeframe], [timeframe]);

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-black/40">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-20 top-20 h-64 w-64 rounded-full bg-[#6b8bff]/30 blur-3xl" />
        <div className="absolute right-32 top-1/3 h-72 w-72 rounded-full bg-[#5cf4d4]/25 blur-3xl" />
        <div className="absolute bottom-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#b48bff]/30 blur-3xl" />
      </div>

      <aside
        className={clsx(
          "hidden h-screen min-w-[88px] flex-col border-r border-white/5 px-4 py-6 lg:flex",
          glassCard,
          neonBorder,
        )}
      >
        <div className="mb-10 flex items-center justify-center text-lg font-semibold tracking-tight text-white">
          Nex<span className="text-[#70e2ff]">Pay</span>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
          {sidebarItems.map(({ icon: Icon, label, href, active }) => (
            <Link
              key={label}
              href={href}
              className={clsx(
                "group relative flex h-16 flex-col items-center justify-center gap-1 rounded-3xl text-xs font-medium uppercase tracking-[0.08em] transition-all",
                "text-white/60 hover:text-white hover:bg-white/10",
                active && "bg-gradient-to-br from-white/20 to-white/5 text-white shadow-lg shadow-[#6b8bff]/30",
              )}
            >
              <Icon className="h-5 w-5 group-hover:scale-105" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 rounded-3xl bg-white/5 p-4 text-xs text-white/70">
          <p className="font-semibold uppercase tracking-[0.08em]">AI Pulse</p>
          <p className="mt-2 leading-relaxed text-white/60">
            Radar detects unusual spikes in travel spending. AI watching 24/7.
          </p>
        </div>
      </aside>

      <main className="relative flex w-full flex-col gap-6 overflow-y-auto px-6 pb-16 pt-8 lg:px-10">
        <div
          className={clsx(
            "sticky top-0 z-10 -mx-6 mb-2 flex items-center justify-between px-6 py-4 lg:-mx-10 lg:px-10",
            "bg-gradient-to-r from-[#11162f]/80 via-[#10152b]/60 to-transparent backdrop-blur-xl",
          )}
        >
          <div className="flex items-center gap-3 text-xl font-semibold text-white">
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white lg:hidden">
              <Menu className="h-4 w-4" />
            </button>
            NexPay AI Dashboard
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
              Beta
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/70 lg:flex">
              <Search className="h-4 w-4 text-white/40" />
              <input
                placeholder="Search insights, transactions, cards..."
                className="w-72 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
            </div>
            <button className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-white/10 text-white transition-all hover:bg-white/20">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#11162f] bg-[#ff7eb6] text-[10px] font-semibold text-white">
                3
              </span>
            </button>
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-gradient-to-br from-[#70e2ff] via-[#6b8bff] to-[#5cf4d4] text-white shadow-lg">
              KP
            </div>
          </div>
        </div>

        <section className="grid gap-5 lg:grid-cols-[312px_1fr]">
          <div
            className={clsx(
              glassCard,
              neonBorder,
              "relative overflow-hidden rounded-3xl p-7 text-white shadow-[0_25px_55px_rgba(9,12,40,0.45)]",
            )}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),transparent_65%)]" />
            <div className="relative flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/50">
                  AI Insights
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  Smart Spend Assistant
                </h2>
              </div>
              <div className="flex flex-col gap-4 text-sm text-white/70">
                {aiInsights.map((insight) => (
                  <div
                    key={insight}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-lg"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 text-[#70e2ff]" />
                    <p className="leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/receipt-scanner"
                className="inline-flex items-center justify-between rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20"
              >
                Explore receipts intelligence
                <Receipt className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {overviewStats.map((stat) => (
                <motion.div
                  key={stat.title}
                  className={clsx(
                    glassCard,
                    neonBorder,
                    "relative overflow-hidden rounded-3xl p-6",
                    "hover:shadow-[0_25px_65px_rgba(17,22,45,0.45)] transition-shadow",
                  )}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  <div
                    className={clsx(
                      "absolute inset-0 opacity-75",
                      "bg-gradient-to-br",
                      stat.accent,
                    )}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.45),transparent_65%)] opacity-40" />
                  <div className="relative flex flex-col gap-4 text-white">
                    <div className="flex items-center justify-between">
                      <div className="rounded-full bg-black/30 p-2">
                        <stat.icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                        {stat.title}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-semibold">{stat.value}</p>
                      <span
                        className={clsx(
                          "rounded-full bg-black/30 px-3 py-1 text-xs font-semibold",
                          stat.cta ? "text-white" : "text-emerald-200",
                        )}
                      >
                        {stat.trend}
                      </span>
                    </div>
                    {stat.cta && (
                      <button className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/25">
                        <CircleDollarSign className="h-4 w-4" />
                        Add Money
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div
              id="analytics"
              className="grid gap-4 lg:grid-cols-[1.7fr_1fr]"
            >
              <div className={clsx(glassCard, neonBorder, "p-6")}>
                <div className="mb-6 flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-lg font-semibold">
                      Spending Trends Overview
                    </h3>
                    <p className="text-sm text-white/60">
                      Discover weekly and monthly flow tracked by NexPay AI
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 p-1">
                    {(["weekly", "monthly"] as Timeframe[]).map((option) => (
                      <button
                        key={option}
                        onClick={() => setTimeframe(option)}
                        className={clsx(
                          "rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition",
                          timeframe === option
                            ? "bg-white/90 text-[#0b1222]"
                            : "text-white/70",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData} barSize={22}>
                      <defs>
                        <linearGradient
                          id="barGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#70e2ff" />
                          <stop offset="100%" stopColor="#5d6bff" />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 12 }}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(96, 110, 255, 0.12)" }}
                        contentStyle={{
                          background: "rgba(14,20,40,0.9)",
                          borderRadius: "18px",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#f7f9ff",
                          boxShadow: "0 20px 40px rgba(10,12,30,0.35)",
                        }}
                        labelStyle={{ color: "rgba(255,255,255,0.45)" }}
                        itemStyle={{ color: "#70e2ff" }}
                      />
                      <Bar dataKey="spending" radius={[12, 12, 12, 12]} fill="url(#barGradient)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={clsx(glassCard, neonBorder, "p-6")}>
                <div className="mb-6 flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-lg font-semibold">
                      Category Breakdown
                    </h3>
                    <p className="text-sm text-white/60">
                      AI clusters spend by merchant signals
                    </p>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <defs>
                        {pieBreakdown.map((slice) => (
                          <linearGradient
                            id={`pie-${slice.name}`}
                            key={slice.name}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.85} />
                            <stop offset="45%" stopColor={slice.color} stopOpacity={0.9} />
                            <stop offset="100%" stopColor={slice.color} stopOpacity={0.7} />
                          </linearGradient>
                        ))}
                      </defs>
                      <Pie
                        data={pieBreakdown}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={70}
                        outerRadius={110}
                        startAngle={90}
                        endAngle={450}
                        paddingAngle={2}
                      >
                        {pieBreakdown.map((entry) => (
                          <Cell key={entry.name} fill={`url(#pie-${entry.name})`} stroke="transparent" />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: "rgba(14,20,40,0.9)",
                          borderRadius: "18px",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#f7f9ff",
                          boxShadow: "0 20px 40px rgba(10,12,30,0.35)",
                        }}
                        labelStyle={{ color: "rgba(255,255,255,0.45)" }}
                        itemStyle={{ color: "#b7c4ff" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  {pieBreakdown.map((slice) => (
                    <div
                      key={slice.name}
                      className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-2 text-sm text-white/70"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{
                            background: slice.color,
                            boxShadow: `0 0 12px ${slice.color}`,
                          }}
                        />
                        {slice.name}
                      </div>
                      <span className="font-semibold text-white">
                        {slice.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
              <div className={clsx(glassCard, neonBorder, "relative overflow-hidden p-6")}>
                <div className="flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-lg font-semibold">Recent Transactions</h3>
                    <p className="text-sm text-white/60">
                      Synced in real-time with linked accounts
                    </p>
                  </div>
                  <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20">
                    <Filter className="h-4 w-4" />
                    Filters
                  </button>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/5">
                  <table className="min-w-full table-auto text-sm text-white/80">
                    <thead className="bg-white/5 text-xs uppercase tracking-[0.18em] text-white/50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold">Date</th>
                        <th className="px-4 py-3 text-left font-semibold">Description</th>
                        <th className="px-4 py-3 text-left font-semibold">Category</th>
                        <th className="px-4 py-3 text-right font-semibold">Amount</th>
                        <th className="px-4 py-3 text-right font-semibold">Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((tx) => (
                        <tr
                          key={`${tx.date}-${tx.description}`}
                          className="border-t border-white/5 transition hover:bg-white/10 hover:text-white"
                        >
                          <td className="px-4 py-4 text-left">{tx.date}</td>
                          <td className="px-4 py-4 text-left">{tx.description}</td>
                          <td className="px-4 py-4 text-left">{tx.category}</td>
                          <td
                            className={clsx(
                              "px-4 py-4 text-right font-semibold",
                              tx.amount < 0 ? "text-rose-200" : "text-emerald-200",
                            )}
                          >
                            {tx.amount < 0 ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                          </td>
                          <td className="px-4 py-4 text-right text-white/60">{tx.method}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div
                id="cards"
                className={clsx(glassCard, neonBorder, "flex h-full flex-col gap-6 p-6")}
              >
                <div className="flex items-center justify-between text-white">
                  <div>
                    <h3 className="text-lg font-semibold">Connected Cards</h3>
                    <p className="text-sm text-white/60">
                      Drag to explore wallets & cards
                    </p>
                  </div>
                </div>
                <div className="relative flex gap-4 overflow-x-auto pb-2 pt-1">
                  {cards.map((card) => {
                    const usagePercent = Math.round((card.balance / card.limit) * 100);
                    return (
                      <motion.div
                        key={card.name}
                        className="relative min-w-[240px] max-w-[260px] rounded-3xl p-5 text-white"
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      >
                        <div
                          className={clsx(
                            "absolute inset-0 rounded-3xl opacity-80",
                            "bg-gradient-to-br",
                            card.gradient,
                          )}
                        />
                        <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),transparent_68%)]" />
                        <div className="relative flex h-full flex-col gap-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs uppercase tracking-[0.24em]">
                                {card.name}
                              </p>
                              <p className="text-sm text-white/80">{card.number}</p>
                            </div>
                            <CreditCard className="h-5 w-5 text-white/80" />
                          </div>
                          <div className="mt-auto">
                            <p className="text-xs text-white/70">Available balance</p>
                            <p className="text-2xl font-semibold">
                              ${card.balance.toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <div className="mb-2 flex items-center justify-between text-xs text-white/70">
                              <span>Credit limit</span>
                              <span>${card.limit.toLocaleString()}</span>
                            </div>
                            <div className="h-2 rounded-full bg-white/20">
                              <div
                                className="h-full rounded-full bg-white/80 transition-all"
                                style={{ width: `${usagePercent}%` }}
                              />
                            </div>
                            <p className="mt-2 text-xs text-white/80">
                              {usagePercent}% utilized
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Link
          href="/receipt-scanner"
          className="group fixed bottom-8 right-8 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#6b8bff] via-[#70e2ff] to-[#5cf4d4] text-white shadow-[0_20px_45px_rgba(15,20,45,0.55)] transition-transform hover:scale-105"
        >
          <Receipt className="h-6 w-6 drop-shadow-lg" />
          <span className="absolute -top-10 right-0 hidden rounded-full border border-white/20 bg-[#0e1531] px-4 py-1 text-xs font-medium tracking-wide text-white/80 shadow-lg group-hover:flex">
            AI Receipt Scanner
          </span>
        </Link>
      </main>
    </div>
  );
}
