"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: "How does the SMS expense tracking work?",
      answer: "SpendWise scans read-only transaction messages from major banks. When your credit card or debit account is charged, our proprietary parser instantly extracts the amount, merchants, and time, updating your dashboard category budgets instantly without requiring manual logging.",
    },
    {
      question: "Is my banking information secure?",
      answer: "Yes, security is our primary focus. SpendWise uses bank-level SSL encryption protocols. We use industry-standard Plaid API integrations, meaning we never store nor see your login credentials. Your financial profile is kept private.",
    },
    {
      question: "Does SpendWise sell my transaction history?",
      answer: "Absolutely not. SpendWise maintains a strict zero-ad business model. We do not sell, rent, nor monetize your financial transaction history. We charge a clear subscription fee for our Pro and Family features to align our interests completely with yours.",
    },
    {
      question: "What if I get duplicate billing alerts?",
      answer: "Our duplicate billing detection algorithm flags overlapping merchant charges automatically. If you're accidentally charged twice for Netflix or a utilities payment, we'll send an instant push notification containing a one-click merchant support ticket draft to help you get refunded quickly.",
    },
    {
      question: "Can I cancel my Pro subscription at any time?",
      answer: "Yes, you can cancel your subscription at any time. Simply head to your Profile Settings under billing, click 'Cancel Plan', and your access will continue until the end of your billing cycle. No hidden cancellation penalties apply.",
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 relative bg-slate-50/60 overflow-hidden">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-secondary border border-primary/20 rounded-full mb-4">
            <ChevronDown className="w-3.5 h-3.5 text-primary" />
            <span className="font-sans font-bold text-[10px] text-dark tracking-wider uppercase">Faq</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-[48px] text-dark leading-tight tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="glass-card rounded-3xl overflow-hidden border border-slate-100 shadow-sm transition-all duration-300"
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-display font-bold text-[15px] sm:text-base text-dark focus:outline-none focus:bg-slate-50/30"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-btn-${idx}`}
                >
                  <span>{item.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="shrink-0 ml-4 p-1.5 rounded-full bg-slate-100 text-gray-muted"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="p-6 pt-0 font-sans text-xs text-gray-muted leading-relaxed border-t border-slate-100/50">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
