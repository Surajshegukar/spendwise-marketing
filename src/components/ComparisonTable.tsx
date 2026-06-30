"use client";

import React from "react";
import { Check, X, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function ComparisonTable() {
  const comparisonData = [
    {
      feature: "AI Insights",
      desc: "Conversational advisory and automated suggestions.",
      spendwise: true,
      traditional: false,
    },
    {
      feature: "Automatic Tracking",
      desc: "No manual entries required. Syncs cards & accounts.",
      spendwise: true,
      traditional: false,
    },
    {
      feature: "SMS Parsing",
      desc: "Reads transaction SMS messages in real-time.",
      spendwise: true,
      traditional: false,
    },
    {
      feature: "Spending Predictions",
      desc: "Forecasts end-of-month limits and targets.",
      spendwise: true,
      traditional: false,
    },
    {
      feature: "Goal Tracking",
      desc: "Dynamically aligns savings vault thresholds.",
      spendwise: true,
      traditional: true,
    },
    {
      feature: "Smart Reports",
      desc: "Weekly reports highlighting transaction fat.",
      spendwise: true,
      traditional: false,
    },
  ];

  return (
    <section className="py-24 px-6 relative bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-[48px] text-dark leading-tight tracking-tight">
            How SpendWise stacks up
          </h2>
          <p className="font-sans text-gray-muted text-base leading-relaxed mt-4">
            See how our intelligent automation compares with traditional, manual budgeting templates.
          </p>
        </div>

        {/* Table Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl overflow-hidden border border-slate-100 shadow-md"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="p-6 font-display font-extrabold text-sm text-dark">Feature</th>
                  <th className="p-6 font-display font-extrabold text-sm text-primary text-center bg-secondary/30">
                    SpendWise
                  </th>
                  <th className="p-6 font-display font-extrabold text-sm text-slate-500 text-center">
                    Traditional Apps
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans">
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                    <td className="p-6">
                      <span className="font-bold text-dark text-base block">{row.feature}</span>
                      <span className="text-[12px] text-gray-muted mt-0.5 block">{row.desc}</span>
                    </td>
                    <td className="p-6 text-center bg-secondary/10">
                      {row.spendwise ? (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-50 text-green-500">
                          <Check className="w-5 h-5 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500">
                          <X className="w-5 h-5 stroke-[3]" />
                        </div>
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.traditional ? (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-50/50 text-green-400">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      ) : (
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-50 text-red-500">
                          <X className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
        
        {/* Verification banner */}
        <div className="flex items-center gap-2.5 justify-center mt-6 text-xs text-gray-muted">
          <ShieldAlert className="w-4 h-4" />
          <span>Verified features as of June 2026. Traditional apps based on top 3 store listings.</span>
        </div>

      </div>
    </section>
  );
}
