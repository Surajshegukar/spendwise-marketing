"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, User, ChevronRight, CornerDownLeft } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
}

export default function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      text: "Hello! I am your SpendWise AI assistant. Ask me anything about your finances, budgets, or savings goals.",
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messageIdCounterRef = useRef(0);

  const sampleQuestions = [
    {
      question: "Can I afford a vacation?",
      answer: "Based on your current cash flow, you save an average of $2,750 per month. If you maintain this trajectory, you can comfortably afford your $3,500 Hawaii trip by September while keeping a robust emergency fund.",
    },
    {
      question: "Where did I overspend?",
      answer: "This month, you spent $620 on 'Food & Dining', which exceeds your target budget by 24% ($120). You also have a duplicate subscription for Netflix ($15.99) that you might want to cancel.",
    },
    {
      question: "How much can I save by Dec?",
      answer: "By cutting down duplicate subscriptions and sticking to your 25% savings goal, you are on track to accumulate $16,500 in net savings by December. I can create a dedicated 'Holiday Vault' for you.",
    }
  ];

  const handleQuestionClick = (qText: string, aText: string) => {
    if (isTyping) return;
    
    // Add user message
    messageIdCounterRef.current += 1;
    const userMsgId = `msg-${messageIdCounterRef.current}`;
    messageIdCounterRef.current += 1;
    const botMsgId = `msg-${messageIdCounterRef.current}`;
    
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, sender: "user", text: qText }
    ]);
    
    setIsTyping(true);

    // Simulate bot typing
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: botMsgId, sender: "bot", text: aText }
      ]);
    }, 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <section id="ai" className="py-24 bg-dark text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left column: Text */}
        <div className="lg:col-span-5 flex flex-col space-y-6 text-left">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full self-start">
            <Sparkles className="w-3.5 h-3.5 text-primary fill-primary/20" />
            <span className="font-sans font-bold text-[10px] text-primary tracking-wider uppercase">
              Meet SpendWise AI
            </span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-[56px] text-white leading-tight tracking-tight">
            Meet your personal AI financial advisor
          </h2>

          <p className="font-sans text-slate-400 text-base leading-relaxed">
            Get instant answers to complex financial questions. SpendWise scans transaction patterns, analyzes subscriptions, and offers real-time guidance to build long-term wealth.
          </p>

          {/* Preset options */}
          <div className="flex flex-col space-y-3 pt-4">
            <span className="font-sans text-xs font-bold text-slate-500 uppercase tracking-wider">
              Click a question to test the AI:
            </span>
            <div className="space-y-2">
              {sampleQuestions.map((sq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuestionClick(sq.question, sq.answer)}
                  disabled={isTyping}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 text-left transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  <span className="font-sans font-semibold text-[14px] text-slate-200 group-hover:text-white">
                    &ldquo;{sq.question}&rdquo;
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Chat Interface */}
        <div className="lg:col-span-7 w-full flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-lg h-[480px] rounded-3xl bg-slate-900/90 border border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden relative"
          >
            {/* Header */}
            <div className="bg-slate-900 border-b border-white/5 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Sparkles className="w-4.5 h-4.5 fill-primary/10" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-bold text-sm text-white">SpendWise Advisor</span>
                  <span className="text-[10px] text-green-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> Online
                  </span>
                </div>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 lenis-clean">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                        msg.sender === "user" ? "bg-white/10 text-white" : "bg-primary text-dark"
                      }`}
                    >
                      {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : "S"}
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs leading-relaxed font-sans ${
                        msg.sender === "user"
                          ? "bg-white/10 text-white rounded-tr-none"
                          : "bg-slate-800 text-slate-200 rounded-tl-none border border-white/5"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary text-dark shrink-0 flex items-center justify-center text-xs font-bold">
                      S
                    </div>
                    <div className="bg-slate-800 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1 border border-white/5">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-slate-900 border-t border-white/5 flex items-center gap-2">
              <input
                type="text"
                disabled
                placeholder="Select a question above..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-400 focus:outline-none placeholder-slate-500 cursor-not-allowed"
              />
              <button
                disabled
                className="p-3 bg-primary/20 text-primary-light rounded-xl cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
