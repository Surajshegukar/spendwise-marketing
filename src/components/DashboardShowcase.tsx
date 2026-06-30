"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Layers, 
  Smartphone, 
  Laptop, 
  Tv, 
  Coffee, 
  ShoppingBag, 
  DollarSign,
  ChevronRight,
  ShieldCheck,
  Zap
} from "lucide-react";

export default function DashboardShowcase() {
  return (
    <section className="py-24 px-6 relative bg-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4">
            <Layers className="w-3.5 h-3.5 text-primary" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Cross Platform</span>
          </div>
          
          <h2 className="font-display font-extrabold text-4xl sm:text-[56px] text-dark leading-tight tracking-tight">
            Manage your wealth from anywhere
          </h2>
          
          <p className="font-sans text-gray-muted text-base leading-relaxed mt-4">
            Access your SpendWise dashboard on desktop, tablet, and mobile. Everything stays fully synchronized in real-time, backed by secure, bank-level encryption.
          </p>
        </div>

        {/* Multi-Device Parallax Showcase */}
        <div className="relative w-full flex justify-center items-center py-8 min-h-[500px] lg:min-h-[600px]">
          
          {/* Main MacBook / Desktop Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-3 flex flex-col relative z-10"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between px-3 pb-3 border-b border-slate-800">
              <div className="flex space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
              </div>
              <div className="w-48 h-5 bg-slate-800 rounded-lg flex items-center justify-center">
                <span className="text-[9px] text-slate-500 font-mono">dashboard.spendwise.ai</span>
              </div>
              <div className="w-8 h-3" />
            </div>

            {/* Dashboard Inner App */}
            <div className="bg-slate-950 rounded-2xl flex h-[350px] sm:h-[450px] overflow-hidden text-left relative">
              {/* Sidebar */}
              <div className="w-16 sm:w-44 border-r border-slate-900 p-4 flex flex-col space-y-6 bg-slate-950 shrink-0">
                <div className="flex items-center space-x-1.5">
                  <span className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center shadow-primary-sm shrink-0">
                    <svg className="w-3.5 h-3.5 text-gray-900" viewBox="0 0 24 24" fill="currentColor"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>
                  </span>
                  <span className="font-display font-bold text-xs text-white hidden sm:block">SpendWise</span>
                </div>
                
                <div className="flex flex-col space-y-1">
                  {["Overview", "Transactions", "Budgets", "Analytics", "Settings"].map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-center space-x-2 px-2 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                        idx === 0 ? "bg-primary/10 text-primary-light" : "text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-primary" : "bg-transparent"}`} />
                      <span className="hidden sm:block">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-6 overflow-y-auto lenis-clean space-y-6">
                
                {/* Stats row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Net Balance", val: "$24,850.42" },
                    { label: "Income This Month", val: "$6,200.00" },
                    { label: "Total Spent", val: "$3,450.00" },
                    { label: "Saved Vault", val: "$6,450.00" },
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-slate-900/50 border border-white/5 rounded-xl p-3.5">
                      <span className="text-[10px] text-slate-500 font-semibold">{stat.label}</span>
                      <span className="block text-xs sm:text-sm font-extrabold text-white mt-1">{stat.val}</span>
                    </div>
                  ))}
                </div>

                {/* Central Charts Area */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                  {/* Chart Card */}
                  <div className="sm:col-span-8 bg-slate-900/50 border border-white/5 rounded-2xl p-4 flex flex-col justify-between h-[180px]">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-white/5">
                      <span className="font-bold text-white">Cashflow Optimization</span>
                      <span className="text-primary font-bold">Live Feed</span>
                    </div>
                    {/* SVG Line chart inside mockup */}
                    <div className="w-full h-[110px] pt-4">
                      <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="innerGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FFC928" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#FFC928" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path d="M0,100 L40,80 L80,90 L120,40 L160,50 L200,20 L240,30 L280,10 L320,15 L360,5 L400,10 L400,100 Z" fill="url(#innerGradient)" />
                        <path d="M0,100 L40,80 L80,90 L120,40 L160,50 L200,20 L240,30 L280,10 L320,15 L360,5 L400,10" fill="none" stroke="#FFC928" strokeWidth="2.5" />
                      </svg>
                    </div>
                  </div>

                  {/* Right mini card */}
                  <div className="sm:col-span-4 bg-slate-900/50 border border-white/5 rounded-2xl p-4 flex flex-col justify-between h-[180px]">
                    <span className="font-bold text-white text-xs">Category Allocations</span>
                    
                    <div className="space-y-2">
                      {[
                        { cat: "Food & Dining", spent: "64%", bg: "bg-primary" },
                        { cat: "Subscriptions", spent: "22%", bg: "bg-blue-500" },
                        { cat: "Travel & Hotels", spent: "14%", bg: "bg-green-500" },
                      ].map((c, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-[9px] text-slate-400 font-semibold">
                            <span>{c.cat}</span>
                            <span>{c.spent}</span>
                          </div>
                          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                            <div className={`h-full ${c.bg} rounded-full`} style={{ width: c.spent }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom row: Recent activity list */}
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-4">
                  <span className="font-bold text-white text-xs block mb-3">Linked Accounts Activity</span>
                  <div className="space-y-2">
                    {[
                      { source: "Chase Debit Visa", code: "...4820", status: "Active Sync", text: "text-green-400" },
                      { source: "Amex Gold Credit", code: "...1002", status: "Active Sync", text: "text-green-400" },
                    ].map((acct, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[11px] border-b border-white/5 pb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full bg-slate-700" />
                          <span className="font-bold text-slate-200">{acct.source}</span>
                          <span className="text-slate-500 font-mono">{acct.code}</span>
                        </div>
                        <span className={`font-semibold ${acct.text}`}>{acct.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Floating Phone Overlay Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 6 }}
            whileInView={{ opacity: 1, x: 0, rotate: 4 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 bottom-[-4%] lg:right-[4%] lg:bottom-[-6%] w-[160px] h-[320px] sm:w-[210px] sm:h-[420px] rounded-[36px] border-[5px] border-slate-900 bg-slate-950 shadow-2xl p-2 hidden md:flex flex-col z-20"
          >
            {/* Mini Notch */}
            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-slate-900 rounded-full" />
            
            {/* Phone Screen Container */}
            <div className="bg-slate-950 rounded-[28px] w-full h-full flex flex-col justify-between p-3 pt-6 text-[10px] text-white">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="font-bold">SpendWise Mobile</span>
                <Zap className="w-3.5 h-3.5 text-primary fill-primary/10" />
              </div>
              
              <div className="bg-slate-900 rounded-xl p-2.5 my-2">
                <span className="text-slate-500 block text-[8px]">Savings Growth</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-bold font-display text-xs text-white">+$1,450</span>
                  <span className="text-[7px] text-green-400 font-bold bg-green-500/10 px-1 rounded">+24%</span>
                </div>
              </div>

              {/* Categories block */}
              <div className="flex-1 flex flex-col justify-center space-y-2">
                {[
                  { label: "Food & Dining", amt: "$342.20", pct: 57 },
                  { label: "Entertainment", amt: "$158.40", pct: 33 },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-900/50 rounded-lg p-2">
                    <div className="flex justify-between text-[8px] text-slate-400 font-semibold mb-1">
                      <span>{item.label}</span>
                      <span>{item.amt}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer row */}
              <div className="bg-slate-900 rounded-xl p-2 mt-2 flex items-center space-x-1.5 border border-white/5">
                <ShieldCheck className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <span className="text-[7px] text-slate-400">Security: Bank-level SSL encrypted</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
