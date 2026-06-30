"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  Play, 
  ArrowRight, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Coffee, 
  Tv, 
  Utensils, 
  X,
  Sparkles,
  ChevronRight
} from "lucide-react";

export default function Hero() {
  const [showDemo, setShowDemo] = useState(false);

  // Floating variants for the cards surrounding the phone
  const floatAnimation1: Variants = {
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const floatAnimation2: Variants = {
    animate: {
      y: [0, 12, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5
      }
    }
  };

  const floatAnimation3: Variants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1
      }
    }
  };

  const floatAnimation4: Variants = {
    animate: {
      y: [0, 8, 0],
      transition: {
        duration: 5.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1.5
      }
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 flex items-center overflow-hidden">
      {/* Background blobs for depth */}
      <div className="absolute top-1/4 right-[10%] w-[350px] h-[350px] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow" />
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column - Content */}
        <div className="lg:col-span-6 flex flex-col space-y-8 z-10 text-left">
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="self-start inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-secondary border border-primary/20 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-primary fill-primary/20" />
            <span className="font-sans font-semibold text-xs text-dark tracking-wide uppercase">
              ✨ AI-Powered Finance
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-[44px] sm:text-[56px] lg:text-[72px] text-dark leading-[1.05] tracking-tight"
          >
            Take Control <br />
            of Your Money <br />
            <span className="relative">
              <span className="text-gradient-gold inline-block">with AI</span>
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-2 left-0 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full"
              />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans font-normal text-lg text-gray-muted leading-relaxed max-w-xl"
          >
            Automatically track expenses, analyze spending habits, receive AI-powered insights, and build smarter financial habits without lifting a finger.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#download"
              className="px-8 py-4 bg-dark text-white hover:bg-slate-800 font-sans font-bold text-base rounded-2xl flex items-center gap-2 shadow-lg shadow-dark/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Download App
              <ArrowRight className="w-5 h-5 text-primary" />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowDemo(true)}
              className="px-8 py-4 bg-white border border-border-light hover:bg-secondary/40 text-dark font-sans font-bold text-base rounded-2xl flex items-center gap-2 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <Play className="w-5 h-5 fill-primary text-primary" />
              Watch Demo
            </motion.button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center space-x-4 pt-4"
          >
            {/* Avatar Stack */}
            <div className="flex -space-x-3">
              {[
                { name: "John", color: "bg-red-200" },
                { name: "Sarah", color: "bg-blue-200" },
                { name: "Michael", color: "bg-yellow-200" },
                { name: "Emily", color: "bg-green-200" },
              ].map((user, idx) => (
                <div
                  key={idx}
                  className={`w-9 h-9 rounded-full ${user.color} border-2 border-white flex items-center justify-center text-xs font-bold text-dark font-display`}
                >
                  {user.name[0]}
                </div>
              ))}
              <div className="w-9 h-9 rounded-full bg-dark border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary font-display">
                +50k
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="font-sans font-semibold text-xs text-gray-muted mt-0.5">
                Trusted by 50,000+ users worldwide
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Illustration */}
        <div className="lg:col-span-6 relative flex justify-center items-center h-[550px] sm:h-[650px] lg:h-[700px] w-full">
          {/* Mockup Container with slight rotation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-[280px] h-[550px] sm:w-[310px] sm:h-[600px] rounded-[48px] border-[8px] border-dark bg-dark shadow-2xl relative overflow-hidden flex flex-col z-20"
          >
            {/* Camera notch */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark rounded-full z-40 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-800 absolute right-4" />
            </div>

            {/* Screen Content */}
            <div className="w-full h-full bg-slate-50 p-4 pt-10 flex flex-col justify-between font-sans text-dark">
              {/* Top Row */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-1.5">
                  <span className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center shadow-primary-sm">
                    <svg className="w-3.5 h-3.5 text-gray-900" viewBox="0 0 24 24" fill="currentColor"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>
                  </span>
                  <span className="font-display font-bold text-sm text-dark">SpendWise</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                  <span className="block w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
              </div>

              {/* Balance Section */}
              <div className="mt-3 bg-dark text-white rounded-2xl p-4 shadow-md flex flex-col space-y-1">
                <span className="text-slate-400 text-xs font-medium">Total Balance</span>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold font-display">$24,850.42</span>
                  <span className="text-[10px] bg-primary/20 text-primary-light font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> +18%
                  </span>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
                  <span>Monthly Inc: $6,200</span>
                  <span>Exp: $3,450</span>
                </div>
              </div>

              {/* Quick Info bar */}
              <div className="mt-3 bg-white rounded-xl p-3 border border-slate-100 flex items-center justify-between shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                    <Utensils className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold">Food & Dining</span>
                    <span className="text-[9px] text-gray-muted">Monthly budget</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[11px] font-bold">$342.20 / $600</span>
                  <div className="w-16 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "57%" }} />
                  </div>
                </div>
              </div>

              {/* Transactions Section */}
              <div className="mt-3 flex-1 flex flex-col">
                <span className="text-xs font-bold text-dark/70 mb-2">Recent Transactions</span>
                <div className="space-y-2 overflow-hidden">
                  {[
                    { title: "Netflix Subscription", category: "Entertainment", price: "-$15.99", icon: <Tv className="w-3.5 h-3.5 text-blue-500" />, bg: "bg-blue-50" },
                    { title: "Starbucks Coffee", category: "Food & Dining", price: "-$4.50", icon: <Coffee className="w-3.5 h-3.5 text-yellow-600" />, bg: "bg-yellow-50" },
                    { title: "Salary Deposit", category: "Income", price: "+$2,850.00", icon: <DollarSign className="w-3.5 h-3.5 text-green-500" />, bg: "bg-green-50", text: "text-green-500" },
                  ].map((t, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-100 shadow-sm">
                      <div className="flex items-center space-x-2">
                        <div className={`w-7 h-7 rounded-lg ${t.bg} flex items-center justify-center`}>
                          {t.icon}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold truncate max-w-[120px]">{t.title}</span>
                          <span className="text-[8px] text-gray-muted">{t.category}</span>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold ${t.text || "text-dark"}`}>{t.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Insight Box */}
              <div className="mt-3 bg-secondary/80 border border-primary/20 rounded-xl p-3 flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-primary fill-primary/20 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-dark">SpendWise AI Insight</span>
                  <p className="text-[9px] text-slate-700 leading-normal mt-0.5">
                    {"\"You've spent 12% less on dining out compared to last week. You're on track to save an extra $120!\""}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Glass Cards surrounding the phone */}

          {/* Card 1: Savings Goal */}
          <motion.div
            variants={floatAnimation1}
            animate="animate"
            className="absolute top-[8%] left-[2%] md:-left-[5%] xl:-left-[12%] z-30 glass-card rounded-2xl p-4 flex items-center space-x-3 w-[150px] sm:w-[170px]"
          >
            <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[10px] text-gray-muted font-semibold tracking-wide uppercase">Savings</span>
              <span className="font-display text-lg font-bold text-green-600">+$250.00</span>
            </div>
          </motion.div>

          {/* Card 2: Food Spending */}
          <motion.div
            variants={floatAnimation2}
            animate="animate"
            className="absolute top-[48%] -left-[5%] md:-left-[12%] xl:-left-[18%] z-30 glass-card rounded-2xl p-4 flex items-center space-x-3 w-[160px] sm:w-[180px]"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[10px] text-gray-muted font-semibold tracking-wide uppercase">Food & Dining</span>
              <span className="font-display text-lg font-bold text-dark">▼ 12% Less</span>
            </div>
          </motion.div>

          {/* Card 3: Netflix Subscription */}
          <motion.div
            variants={floatAnimation3}
            animate="animate"
            className="absolute top-[18%] -right-[3%] md:-right-[8%] xl:-right-[14%] z-30 glass-card rounded-2xl p-4 flex items-center space-x-3 w-[170px] sm:w-[190px]"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              <Tv className="w-5 h-5 text-blue-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[10px] text-gray-muted font-semibold tracking-wide uppercase">Netflix Plan</span>
              <span className="font-display text-lg font-bold text-danger">-$15.99</span>
            </div>
          </motion.div>

          {/* Card 4: Budget Goal */}
          <motion.div
            variants={floatAnimation4}
            animate="animate"
            className="absolute top-[60%] -right-[8%] md:-right-[14%] xl:-right-[20%] z-30 glass-card rounded-2xl p-4 flex flex-col w-[140px] sm:w-[160px]"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans text-[10px] text-gray-muted font-bold tracking-wide uppercase">Budget</span>
              <span className="font-sans text-[10px] font-extrabold text-primary">85% Limit</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full" style={{ width: "85%" }} />
            </div>
            <span className="font-sans text-[9px] text-slate-500 mt-1.5 leading-tight">
              On track this month
            </span>
          </motion.div>

          {/* Backdrop yellow glow behind phone */}
          <div className="absolute top-[20%] left-[20%] w-[250px] h-[250px] bg-primary/20 rounded-full blur-[80px] -z-10" />
        </div>
      </div>

      {/* Demo Modal Dialog */}
      <AnimatePresence>
        {showDemo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDemo(false)}
              className="absolute inset-0 bg-dark/70 backdrop-blur-md"
            />
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl bg-white border border-border-light rounded-3xl overflow-hidden shadow-2xl relative z-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDemo(false)}
                className="absolute top-4 right-4 p-2 text-gray-muted hover:text-dark hover:bg-slate-100 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Close demo modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 border-b border-border-light bg-slate-50/50">
                <h3 className="font-display font-bold text-xl text-dark flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary fill-primary/20" /> SpendWise AI Demo Preview
                </h3>
              </div>

              {/* Demo video/interactive mockup loop */}
              <div className="p-8 aspect-video bg-dark flex flex-col items-center justify-center text-center relative">
                {/* Glow backdrop inside modal */}
                <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px]" />
                
                <div className="glass-card-dark rounded-2xl p-6 border border-white/5 max-w-md flex flex-col space-y-4 relative z-10">
                  <Sparkles className="w-8 h-8 text-primary fill-primary/20 self-center animate-pulse" />
                  <h4 className="font-display font-semibold text-white text-lg">SpendWise Interactive Experience</h4>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    Watch SpendWise sync bank accounts, parse transaction SMS alerts in real-time, generate smart categories, and prompt you with actionable budgets.
                  </p>
                  <button
                    onClick={() => setShowDemo(false)}
                    className="self-center bg-primary hover:bg-primary-light text-dark font-sans font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all duration-200"
                  >
                    Start Saving Now
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
