"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { UserPlus, Eye, Cpu, Sliders } from "lucide-react";

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the timeline container to animate the connecting line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    {
      num: "01",
      title: "Create Account",
      description: "Securely sign up in seconds. SpendWise implements bank-level security protocols and biometric integrations to safeguard your financial profile from day one.",
      icon: <UserPlus className="w-5 h-5 text-dark" />,
    },
    {
      num: "02",
      title: "Connect SMS",
      description: "Grant read-only access to SMS transactional notifications. We automatically monitor real-time messages from major institutions, eliminating manual input.",
      icon: <Sliders className="w-5 h-5 text-dark" />,
    },
    {
      num: "03",
      title: "AI Reads Transactions",
      description: "Our proprietary LLM parses banking messages. It understands merchants, extracts transaction amounts, and flags transaction types automatically.",
      icon: <Eye className="w-5 h-5 text-dark" />,
    },
    {
      num: "04",
      title: "Analyzes Spending",
      description: "SpendWise segments transaction records. It aggregates food, utilities, recurring items, and travel expenses into highly accessible visual categories.",
      icon: <Cpu className="w-5 h-5 text-dark" />,
    },
    {
      num: "05",
      title: "Creates Budget",
      description: "Based on historical cashflows, the advisor creates limits. It suggests savings vaults tailored to your exact monthly income and spending patterns.",
      icon: <Sliders className="w-5 h-5 text-dark" />,
    },
    {
      num: "06",
      title: "Gives Recommendations",
      description: "Receive proactive notifications when savings marks are met, duplicate subscriptions occur, or budget thresholds are approached.",
      icon: <Sliders className="w-5 h-5 text-dark" />,
    },
  ];

  return (
    <section className="py-24 px-6 relative bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4">
            <Sliders className="w-3.5 h-3.5 text-primary" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Simple Flow</span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-[56px] text-dark leading-tight tracking-tight">
            How SpendWise works
          </h2>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-8 sm:pl-16 space-y-16">
          
          {/* Background static line */}
          <div className="absolute left-[20px] sm:left-[36px] top-4 bottom-4 w-1 bg-slate-100 rounded-full" />
          
          {/* Animated scrolling path line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-[20px] sm:left-[36px] top-4 bottom-4 w-1 bg-primary rounded-full z-10"
          />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 group"
            >
              {/* Timeline Indicator Hub */}
              <div className="absolute left-[-48px] sm:left-[-96px] flex items-center justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white border-2 border-slate-200 group-hover:border-primary flex items-center justify-center font-display font-bold text-sm text-dark shadow-sm z-20 transition-colors duration-300">
                  {step.num}
                </div>
              </div>

              {/* Content Panel */}
              <div className="flex-1 glass-card rounded-3xl p-6 sm:p-8 relative">
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-slate-200 group-hover:bg-primary transition-colors duration-300" />
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-dark mb-3">
                  {step.title}
                </h3>
                <p className="font-sans text-gray-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
