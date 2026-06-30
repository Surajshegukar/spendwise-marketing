"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, ShieldCheck, DollarSign } from "lucide-react";

interface CountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

function CountUp({ end, duration = 2, decimals = 0, prefix = "", suffix = "" }: CountUpProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function - easeOutQuad
      const easedProgress = progress * (2 - progress);
      
      const currentCount = easedProgress * end;
      countRef.current = currentCount;
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-display font-bold tabular-nums">
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statsList = [
    {
      label: "Active Users",
      value: <CountUp end={50} suffix="K+" />,
      description: "Saving smarter everyday",
      icon: <Users className="w-5 h-5 text-yellow-600" />,
      bg: "bg-yellow-50",
    },
    {
      label: "Expenses Tracked",
      value: <CountUp end={2.4} decimals={1} prefix="$" suffix="M+" />,
      description: "In transaction volume",
      icon: <DollarSign className="w-5 h-5 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      label: "Satisfaction Rate",
      value: <CountUp end={98} suffix="%" />,
      description: "Five-star customer reviews",
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      label: "App Rating",
      value: <CountUp end={4.9} decimals={1} suffix=" ★" />,
      description: "Top rated personal finance tool",
      icon: <Star className="w-5 h-5 text-orange-600" />,
      bg: "bg-orange-50",
    },
  ];

  return (
    <section className="py-20 px-6 relative bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between items-start"
            >
              <div className="flex justify-between items-center w-full mb-6">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-[44px] font-display font-extrabold text-dark leading-none tracking-tight">
                  {stat.value}
                </span>
                <span className="font-sans font-bold text-base text-dark mt-2">
                  {stat.label}
                </span>
                <span className="font-sans text-xs text-gray-muted mt-1 leading-normal">
                  {stat.description}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
