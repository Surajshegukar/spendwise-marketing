"use client";

import React from "react";
import { motion } from "framer-motion";
import { DollarSign, ShieldAlert, Sparkles, TrendingUp, Zap, HelpCircle } from "lucide-react";

export default function Benefits() {
  const benefits = [
    {
      title: "Save More",
      tagline: "Build security effortlessy",
      description: "Set up auto-vaults that dynamically adjust to your weekly budgets. SpendWise moves small sums to savings automatically when you buy below your limit, helping you save an average of $380 more each month.",
      accentColor: "bg-primary/20 text-yellow-600",
      glowBg: "from-primary/10 to-transparent",
      icon: <DollarSign className="w-6 h-6" />,
    },
    {
      title: "Spend Smarter",
      tagline: "Eliminate budget friction",
      description: "Stop manually logging details. SpendWise connects to your SMS alerts and bank transactions in real-time, matching dining out and subscriptions instantly. Get real-time alerts before you overspend.",
      accentColor: "bg-blue-500/20 text-blue-500",
      glowBg: "from-blue-500/10 to-transparent",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      title: "Grow Wealth",
      tagline: "Uncover hidden investments",
      description: "Identify redundant subscriptions, duplicate utility charges, and unused plans. SpendWise compiles your monthly leakages into a neat investment vault, projecting your wealth 5, 10, or 20 years into the future.",
      accentColor: "bg-green-500/20 text-green-500",
      glowBg: "from-green-500/10 to-transparent",
      icon: <TrendingUp className="w-6 h-6" />,
    },
  ];

  return (
    <section className="py-24 px-6 relative bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Your Advantages</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-[56px] text-dark leading-tight tracking-tight">
            Financial control, simplified
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between items-start overflow-hidden relative min-h-[380px]"
            >
              {/* Radial gradient background accent for glowing effect */}
              <div className={`absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-br ${benefit.glowBg} rounded-full blur-[50px] -z-10`} />

              <div className="flex flex-col space-y-6">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl ${benefit.accentColor} flex items-center justify-center`}>
                  {benefit.icon}
                </div>

                <div className="flex flex-col space-y-2">
                  <span className="font-sans text-[10px] text-gray-muted font-bold tracking-widest uppercase">
                    {benefit.tagline}
                  </span>
                  <h3 className="font-display font-black text-2xl text-dark">
                    {benefit.title}
                  </h3>
                </div>

                <p className="font-sans text-gray-muted text-[14px] leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Decorative button */}
              <div className="pt-6 w-full border-t border-slate-100 flex items-center justify-between text-xs font-bold text-dark cursor-pointer group mt-4">
                <span>Learn more about {benefit.title.toLowerCase()}</span>
                <ChevronRight className="w-4 h-4 text-gray-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Chevron helper
function ChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
