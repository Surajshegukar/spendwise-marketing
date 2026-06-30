"use client";

import React, { useState } from "react";
import { Check, ShieldCheck, Sparkles, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Free",
      price: billingPeriod === "monthly" ? "$0" : "$0",
      desc: "Essentials for tracking cash flow.",
      popular: false,
      cta: "Get Started Free",
      features: [
        "Manual category tagging",
        "SMS tracking for 1 bank",
        "Basic monthly budgets",
        "Basic insights dashboard",
      ],
      bgClass: "glass-card border-slate-100",
      textClass: "text-dark",
      btnClass: "bg-white border border-border-light hover:bg-secondary/40 text-dark",
    },
    {
      name: "Pro",
      price: billingPeriod === "monthly" ? "$9" : "$7",
      desc: "Full automated wealth control.",
      popular: true,
      cta: "Start Free Trial",
      features: [
        "Unlimited SMS parsing & syncs",
        "AI Advisor conversational chat",
        "Predictive spending alerts",
        "Duplicate billing detectors",
        "Interactive savings vaults",
        "Goal forecasting dashboards",
      ],
      bgClass: "glass-card-dark bg-slate-900 border-white/5 relative",
      textClass: "text-white",
      btnClass: "bg-primary hover:bg-primary-light text-dark",
      glowBg: "absolute top-[-10%] right-[-10%] w-[120%] h-[120%] bg-primary/10 rounded-full blur-[80px] -z-10",
    },
    {
      name: "Family",
      price: billingPeriod === "monthly" ? "$15" : "$12",
      desc: "Collaborative budgets for household goals.",
      popular: false,
      cta: "Start Family Plan",
      features: [
        "Up to 5 synced accounts/phones",
        "Shared savings vaults & goals",
        "Smart tax estimation panels",
        "Premium priority support channels",
        "Custom banking CSV exports",
      ],
      bgClass: "glass-card border-slate-100",
      textClass: "text-dark",
      btnClass: "bg-white border border-border-light hover:bg-secondary/40 text-dark",
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Background radial layer */}
      <div className="absolute top-[40%] left-[10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary fill-primary/20" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Simple Pricing</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-[56px] text-dark leading-tight tracking-tight">
            Plans for every path
          </h2>
          <p className="font-sans text-gray-muted text-base leading-relaxed mt-4">
            Select the plan that matches your savings rate. Save up to 20% with annual plans.
          </p>

          {/* Toggle Switch */}
          <div className="mt-8 flex justify-center">
            <div className="bg-slate-100 p-1 rounded-2xl flex items-center space-x-1 border border-slate-200/50">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs transition-all duration-300 ${
                  billingPeriod === "monthly"
                    ? "bg-white text-dark shadow-sm"
                    : "text-gray-muted hover:text-dark"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs flex items-center gap-1.5 transition-all duration-300 ${
                  billingPeriod === "yearly"
                    ? "bg-white text-dark shadow-sm"
                    : "text-gray-muted hover:text-dark"
                }`}
              >
                Yearly
                <span className="bg-primary/20 text-yellow-600 font-extrabold text-[9px] px-1.5 py-0.5 rounded-md">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`rounded-3xl p-8 flex flex-col justify-between items-stretch transition-transform duration-300 hover:scale-[1.02] ${plan.bgClass}`}
            >
              {plan.glowBg && <div className={plan.glowBg} />}
              
              {/* Card Header */}
              <div className="flex flex-col space-y-4">
                <div className="flex justify-between items-center w-full">
                  <h3 className="font-display font-black text-2xl tracking-tight">{plan.name}</h3>
                  {plan.popular && (
                    <span className="bg-primary text-dark font-sans font-bold text-[10px] tracking-wide uppercase px-3 py-1 rounded-full flex items-center gap-1 shadow-md shadow-primary/10">
                      <Star className="w-3 h-3 fill-dark" /> Most Popular
                    </span>
                  )}
                </div>

                <div className="flex items-baseline space-x-1.5">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl">{plan.price}</span>
                  <span className={`font-sans text-xs font-semibold ${plan.popular ? "text-slate-400" : "text-gray-muted"}`}>
                    / month {billingPeriod === "yearly" && "billed annually"}
                  </span>
                </div>

                <p className={`font-sans text-xs ${plan.popular ? "text-slate-400" : "text-gray-muted"} leading-normal`}>
                  {plan.desc}
                </p>
              </div>

              {/* Card Feature list */}
              <div className="my-8 flex-1">
                <ul className="space-y-3.5">
                  {plan.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start space-x-3 text-xs leading-normal">
                      <Check className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                      <span className={plan.popular ? "text-slate-300" : "text-slate-600"}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card CTA */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`#signup-${plan.name.toLowerCase()}`}
                className={`text-center font-sans font-extrabold text-xs py-3.5 rounded-2xl shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary ${plan.btnClass}`}
              >
                {plan.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
