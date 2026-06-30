"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Zap, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="download" className="py-20 px-6 relative bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative bg-slate-900 rounded-[32px] overflow-hidden p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 text-white border border-white/5 shadow-2xl"
        >
          {/* Radial gold glow inside banner */}
          <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Left Column: Content */}
          <div className="flex-1 flex flex-col space-y-6 text-left relative z-10">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full self-start">
              <Sparkles className="w-3.5 h-3.5 text-primary fill-primary/20" />
              <span className="font-sans font-bold text-[10px] text-primary tracking-wider uppercase">Download Today</span>
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-[48px] text-white leading-tight tracking-tight">
              Ready to master <br />your finances?
            </h2>
            
            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Join over 50,000+ smart savers automating their budgets, scanning duplicate bank subscriptions, and building wealth.
            </p>

            {/* Badges buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* App Store */}
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#appstore"
                className="bg-white hover:bg-slate-50 text-dark px-5 py-3 rounded-2xl flex items-center gap-3 shadow-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
              >
                {/* Apple logo SVG */}
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.61.7-1.15 1.84-1.01 2.96 1.12.09 2.27-.58 2.94-1.39" />
                </svg>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] uppercase font-bold text-gray-muted leading-tight">Download on the</span>
                  <span className="text-xs font-black font-display tracking-tight leading-tight">App Store</span>
                </div>
              </motion.a>

              {/* Play Store */}
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#playstore"
                className="bg-white hover:bg-slate-50 text-dark px-5 py-3 rounded-2xl flex items-center gap-3 shadow-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
              >
                {/* Google Play logo SVG */}
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 3.007c0-.12.01-.24.03-.356l10.3 10.3-10.3 10.3A1.5 1.5 0 0 1 5 21V3.007Zm.81-1.072 11.232 5.922L13.56 12.33 5.81 1.935ZM14.974 12.83l2.88-2.88 4.545 2.45a1.5 1.5 0 0 1 0 2.6l-4.545 2.45-2.88-2.62ZM5.81 22.74l7.75-7.75 3.482 4.472L5.81 22.74Z" />
                </svg>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] uppercase font-bold text-gray-muted leading-tight">Get it on</span>
                  <span className="text-xs font-black font-display tracking-tight leading-tight">Google Play</span>
                </div>
              </motion.a>
            </div>
          </div>

          {/* Right Column: Simulated phone */}
          <div className="flex-1 flex justify-center lg:justify-end relative h-[300px] w-full max-w-sm lg:max-w-none">
            {/* Phone Mockup floating */}
            <motion.div
              initial={{ rotate: 12, y: 40 }}
              whileInView={{ rotate: 8, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-[200px] h-[340px] rounded-[36px] border-[5px] border-slate-800 bg-slate-950 p-2 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Screen Top Bar */}
              <div className="flex justify-between items-center text-[7px] text-slate-500 pb-1.5 border-b border-white/5">
                <span>9:41 AM</span>
                <div className="w-10 h-2 bg-slate-800 rounded-full" />
                <span>SpendWise</span>
              </div>
              
              {/* Card visual */}
              <div className="bg-slate-900 rounded-xl p-3 flex flex-col space-y-1.5 my-2">
                <span className="text-[8px] text-slate-400">Monthly Net Savings</span>
                <span className="font-display font-extrabold text-base text-primary leading-none">$2,750.00</span>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "48%" }} />
                </div>
              </div>

              {/* Chat snippet */}
              <div className="bg-slate-900 rounded-xl p-2.5 flex items-start space-x-1.5 border border-white/5 flex-1 overflow-hidden">
                <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <svg className="w-2.5 h-2.5 text-gray-900" viewBox="0 0 24 24" fill="currentColor"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>
                </span>
                <div className="flex flex-col text-[7px] text-slate-300">
                  <span className="font-bold text-white">AI Suggestion</span>
                  <p className="mt-0.5 leading-relaxed">
                    &ldquo;You saved an extra $250 by cutting down unused streaming trials. Ready to move to your Hawaii Vault?&rdquo;
                  </p>
                </div>
              </div>

              {/* Status note */}
              <div className="bg-slate-900 p-2 rounded-xl border border-white/5">
                <span className="text-[7px] text-green-400 font-bold block text-center">Verified Encryption Secure</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
