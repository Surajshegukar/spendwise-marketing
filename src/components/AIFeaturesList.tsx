"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  LineChart, 
  Sparkles, 
  Tv, 
  AlertTriangle, 
  BellRing, 
  Activity, 
  Target, 
  Lightbulb 
} from "lucide-react";

export default function AIFeaturesList() {
  const aiFeatures = [
    {
      title: "Smart Spending Prediction",
      desc: "Forecasts your end-of-month balance based on early shopping velocities and seasonal patterns.",
      icon: <TrendingUp className="w-5 h-5 text-yellow-600" />,
      bg: "bg-yellow-50",
    },
    {
      title: "Budget Forecasting",
      desc: "Simulates cash flow scenarios to prepare limits for upcoming tax, medical, or holiday spikes.",
      icon: <LineChart className="w-5 h-5 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      title: "Savings Recommendations",
      desc: "Pins specific subscription fat and flags micro-leaks, giving recommendations on where to redirect cash.",
      icon: <Sparkles className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      title: "Subscription Detection",
      desc: "Highlights active, rising, or duplicate plans, giving you a one-click dashboard to cancel.",
      icon: <Tv className="w-5 h-5 text-orange-600" />,
      bg: "bg-orange-50",
    },
    {
      title: "Duplicate Expense Detection",
      desc: "Identifies billing errors, merchant double-charges, and overlapping service trials automatically.",
      icon: <AlertTriangle className="w-5 h-5 text-red-600" />,
      bg: "bg-red-50",
    },
    {
      title: "Smart Bill Reminders",
      desc: "Syncs billing deadlines to avoid late fees, suggesting optimization paths before pay cycles.",
      icon: <BellRing className="w-5 h-5 text-purple-600" />,
      bg: "bg-purple-50",
    },
    {
      title: "Financial Health Score",
      desc: "Computes a real-time index based on cash flow margins, savings rates, and debt ratios.",
      icon: <Activity className="w-5 h-5 text-teal-600" />,
      bg: "bg-teal-50",
    },
    {
      title: "Interactive Goal Planner",
      desc: "Sets custom savings landmarks for assets, downpayments, or vacations, suggesting pacing adjustments.",
      icon: <Target className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50",
    },
    {
      title: "Investment Insights",
      desc: "Channels excess safety margins into low-risk yield vaults, ensuring passive growth of reserves.",
      icon: <Lightbulb className="w-5 h-5 text-pink-600" />,
      bg: "bg-pink-50",
    },
  ];

  return (
    <section className="py-24 px-6 relative bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-[48px] text-dark leading-tight tracking-tight">
            Intelligent AI tools for every dollar
          </h2>
          <p className="font-sans text-gray-muted text-base leading-relaxed mt-4">
            Leverage state-of-the-art predictive intelligence to optimize cash allocations, discover leaks, and expand your portfolio margin automatically.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiFeatures.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col items-start text-left"
            >
              <div className={`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center mb-4`}>
                {feat.icon}
              </div>
              <h3 className="font-display font-bold text-[17px] text-dark mb-2">
                {feat.title}
              </h3>
              <p className="font-sans text-gray-muted text-xs leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
