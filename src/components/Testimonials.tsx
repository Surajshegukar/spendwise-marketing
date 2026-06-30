"use client";

import React from "react";
import { Star, ShieldCheck, Heart } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Product Designer",
      company: "Airbnb",
      saved: "Saved $1,850/yr",
      text: "SpendWise is a game-changer. The SMS parser auto-tracks every purchase without lag. I identified three subscriptions I forgot I had in the first week!",
      avatar: "SJ",
      color: "bg-red-100 text-red-600",
    },
    {
      name: "Alex Rivera",
      role: "Software Engineer",
      company: "Stripe",
      saved: "Saved $2,400/yr",
      text: "As someone who hates manual tracking, this AI assistant is brilliant. It handles categorizations perfectly. I can finally see where my money leaks.",
      avatar: "AR",
      color: "bg-blue-100 text-blue-600",
    },
    {
      name: "Marcus Vance",
      role: "Financial Analyst",
      company: "Deloitte",
      saved: "Saved $3,200/yr",
      text: "The budget forecasting algorithm is spot on. It correctly projected my vacation expenses and kept my goals aligned. Highly recommended.",
      avatar: "MV",
      color: "bg-green-100 text-green-600",
    },
    {
      name: "Jessica Chen",
      role: "Content Creator",
      company: "Self-Employed",
      saved: "Saved $1,200/yr",
      text: "The interactive AI chat feels like talking to a real human planner. It answered questions about my dining out habits in seconds.",
      avatar: "JC",
      color: "bg-purple-100 text-purple-600",
    },
    {
      name: "David Kim",
      role: "Growth Lead",
      company: "Shopify",
      saved: "Saved $2,100/yr",
      text: "Outstanding design and fluid interactions. It feels like an Apple product. The smart budget planner is extremely satisfying to use.",
      avatar: "DK",
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-slate-50/60 overflow-hidden relative">
      <div className="absolute top-[20%] right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl sm:text-[48px] text-dark leading-tight tracking-tight">
          Loved by builders worldwide
        </h2>
        <p className="font-sans text-gray-muted text-base leading-relaxed mt-4">
          See how members are automating their savings and taking control of their cashflow.
        </p>
      </div>

      {/* Infinite scrolling marquee of testimonials */}
      <div className="relative w-full flex items-center overflow-hidden py-6 select-none">
        {/* Fading side overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        {/* Marquee track */}
        <div className="flex w-max items-center space-x-6 animate-marquee hover:[animation-play-state:paused]">
          {/* Loop 1 */}
          {testimonials.map((test, idx) => (
            <TestimonialCard key={`test-1-${idx}`} test={test} />
          ))}
          {/* Loop 2 */}
          {testimonials.map((test, idx) => (
            <TestimonialCard key={`test-2-${idx}`} test={test} />
          ))}
          {/* Loop 3 */}
          {testimonials.map((test, idx) => (
            <TestimonialCard key={`test-3-${idx}`} test={test} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  saved: string;
  text: string;
  avatar: string;
  color: string;
}

// Child Card component for readability
function TestimonialCard({ test }: { test: TestimonialItem }) {
  return (
    <div className="w-[300px] sm:w-[350px] glass-card rounded-3xl p-6 text-left shrink-0 flex flex-col justify-between h-[230px] border border-slate-100 shadow-sm relative group hover:border-primary/30 transition-all duration-300">
      
      <div>
        {/* Star Rating Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-0.5">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-primary text-primary" />
            ))}
          </div>
          <span className="text-[9px] font-sans font-bold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">
            {test.saved}
          </span>
        </div>

        {/* Review Text */}
        <p className="font-sans text-xs text-gray-muted leading-relaxed font-medium">
          &ldquo;{test.text}&rdquo;
        </p>
      </div>

      {/* User Bio Row */}
      <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 mt-4">
        <div className={`w-8 h-8 rounded-full ${test.color} flex items-center justify-center font-display font-extrabold text-[11px]`}>
          {test.avatar}
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-xs text-dark">{test.name}</span>
          <span className="font-sans text-[10px] text-gray-muted font-medium">
            {test.role} at <span className="font-bold text-dark">{test.company}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
