"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  MessageSquare, 
  Wallet, 
  TrendingUp, 
  Activity, 
  ArrowUpRight, 
  ShieldAlert, 
  CreditCard,
  Percent,
  Calendar,
  Lock
} from "lucide-react";

export default function FeaturesBento() {
  const [savingsRate, setSavingsRate] = useState(25);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Constants for slider math
  const monthlyIncome = 6200;
  const monthlySavings = Math.round(monthlyIncome * (savingsRate / 100));
  const yearlySavings = monthlySavings * 12;

  // Custom data for charts
  const linePoints = "0,80 30,50 60,65 90,30 120,40 150,15 180,25 210,5 240,10 270,0 300,10";

  return (
    <section id="features" className="py-24 px-6 relative bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4"
          >
            <Wallet className="w-3.5 h-3.5 text-primary" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Powerful Features</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-[56px] text-dark leading-tight tracking-tight"
          >
            Everything you need <br />
            to master your money
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[220px]">
          
          {/* Card 1: Large Dashboard Analytics (6 cols on md, 2 rows height) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 md:row-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] -z-10" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="font-sans text-[10px] text-gray-muted font-bold tracking-wide uppercase">Interactive Analytics</span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-dark mt-1">Smart Cashflow Dashboard</h3>
              </div>
              <div className="flex items-center space-x-2 bg-slate-100/80 p-1 rounded-xl text-xs font-semibold text-gray-muted">
                <span className="bg-white text-dark px-3 py-1 rounded-lg shadow-sm">Monthly</span>
                <span className="px-3 py-1">Weekly</span>
              </div>
            </div>

            {/* Simulated Graph */}
            <div className="flex-1 flex flex-col justify-end min-h-[160px] relative">
              <div className="absolute top-0 left-0 right-0 flex justify-between text-[10px] text-gray-muted font-mono border-b border-slate-100 pb-2">
                <span>Income: $6,200.00</span>
                <span>Expenses: $3,450.00</span>
                <span className="text-green-500 font-bold">Net: +$2,750.00</span>
              </div>
              
              {/* Responsive SVG Chart */}
              <div className="w-full h-[120px] pt-4">
                <svg className="w-full h-full" viewBox="0 0 300 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFC928" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#FFC928" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Fill */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    d={`M0,80 L${linePoints} L300,80 Z`}
                    fill="url(#chartGradient)"
                  />
                  
                  {/* Stroke */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    d={`M0,80 L${linePoints}`}
                    fill="none"
                    stroke="#FFC928"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Chart labels */}
              <div className="flex justify-between text-[9px] text-gray-muted font-bold pt-2 border-t border-slate-100">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>

            {/* Dashboard breakdown items */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-100">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-muted font-semibold">Investments</span>
                <span className="text-sm font-extrabold text-dark mt-0.5">$18,400</span>
              </div>
              <div className="flex flex-col border-x border-slate-100 px-4">
                <span className="text-[10px] text-gray-muted font-semibold">Total Savings</span>
                <span className="text-sm font-extrabold text-dark mt-0.5">$6,450</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-gray-muted font-semibold">Budget Limit</span>
                <span className="text-sm font-extrabold text-dark mt-0.5">85% reached</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Smart Budget Planning (4 cols on md, 2 rows height) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-4 md:row-span-2 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative bg-slate-900 text-white"
          >
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-primary/10 to-transparent -z-10" />
            
            <div className="flex flex-col">
              <span className="font-sans text-[10px] text-primary font-bold tracking-wide uppercase">Interactive Planner</span>
              <h3 className="font-display font-bold text-xl text-white mt-1">Smart Budget Planner</h3>
              <p className="font-sans text-xs text-slate-400 leading-normal mt-2">
                Drag the savings slider to see how AI allocates your income dynamically.
              </p>
            </div>

            {/* Interactive Slider Widget */}
            <div className="my-6 bg-slate-800/50 rounded-2xl p-4 border border-white/5 flex flex-col space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-300">Savings Rate</span>
                <span className="font-display font-black text-primary text-base">{savingsRate}%</span>
              </div>
              
              <input
                type="range"
                min="10"
                max="50"
                value={savingsRate}
                onChange={(e) => setSavingsRate(Number(e.target.value))}
                className="w-full accent-primary bg-slate-700 h-1.5 rounded-full cursor-pointer"
                aria-label="Savings rate selector"
              />

              <div className="space-y-2 pt-2 border-t border-slate-700/50">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Monthly Savings:</span>
                  <span className="font-bold text-white">${monthlySavings.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Yearly Savings:</span>
                  <span className="font-bold text-green-400">${yearlySavings.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-slate-400 pt-3 border-t border-white/5">
              <Lock className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Calculated using smart bank-grade protocols.</span>
            </div>
          </motion.div>

          {/* Card 3: Auto SMS Tracking (4 cols on md, 1 row height) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-yellow-50 border border-yellow-100 flex items-center justify-center text-primary">
                <MessageSquare className="w-4.5 h-4.5" />
              </div>
              <span className="font-display font-bold text-[15px] text-dark">Auto SMS Tracking</span>
            </div>
            
            {/* Simulation of SMS popup */}
            <div className="bg-slate-100/70 border border-slate-200/50 rounded-xl p-2.5 my-2 flex flex-col space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[9px] text-dark">Chase Bank Notification</span>
                <span className="text-[8px] text-gray-muted">Just now</span>
              </div>
              <p className="text-[9px] text-slate-600 leading-normal">
                Chase: Charged $45.20 at Whole Foods. Reply to categorize as Groceries.
              </p>
            </div>

            <span className="font-sans text-[11px] text-gray-muted leading-tight">
              SpendWise parses bank alerts instantly to update your dashboard automatically.
            </span>
          </motion.div>

          {/* Card 4: AI Spending Insights (4 cols on md, 1 row height) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-primary">
                <Sparkles className="w-4.5 h-4.5 fill-primary/20" />
              </div>
              <span className="font-display font-bold text-[15px] text-dark">AI Spending Insights</span>
            </div>

            <div className="flex items-center space-x-2 text-green-600 font-sans text-xs font-bold bg-green-50 px-3 py-2 rounded-xl self-start my-2">
              <TrendingUp className="w-4.5 h-4.5" />
              <span>Coffee spending down 24%</span>
            </div>

            <span className="font-sans text-[11px] text-gray-muted leading-tight">
              Receive smart prompts predicting weekly limits and alerting duplicate subscriptions.
            </span>
          </motion.div>

          {/* Card 5: Credit Score (4 cols on md, 1 row height) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onMouseEnter={() => setHoveredCard(5)}
            onMouseLeave={() => setHoveredCard(null)}
            className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col justify-between overflow-hidden relative"
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <span className="font-display font-bold text-[15px] text-dark">Credit Score Tracker</span>
              </div>
              <span className="text-[10px] font-sans font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">Active</span>
            </div>

            {/* Animated Gauge Dial */}
            <div className="flex items-center justify-between my-2">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    className="text-primary"
                    strokeWidth="3.5"
                    strokeDasharray="78, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    initial={{ strokeDasharray: "0, 100" }}
                    whileInView={{ strokeDasharray: "78, 100" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-[10px] font-black font-display text-dark">780</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[11px] font-bold text-green-500">Excellent</span>
                <span className="text-[8px] text-gray-muted">Updated yesterday</span>
              </div>
            </div>

            <span className="font-sans text-[11px] text-gray-muted leading-tight">
              Monitor your credit health score details with automated monthly checkups.
            </span>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
