"use client";

import React from "react";

export default function TrustedLogos() {
  const logos = [
    {
      name: "Apple",
      svg: (
        <svg className="w-24 h-8 fill-current" viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.5 17c0-2.3 1.2-4.3 3.1-5.5-1.1-1.6-2.9-2.6-4.9-2.7-2 0-4 1.4-5.1 1.4-1 0-2.7-1.2-4.3-1.2-2.1 0-4.1 1.2-5.1 3-2.1 3.7-.5 9.1 1.5 12 1 1.4 2.1 3 3.6 2.9 1.5-.1 2-.9 3.8-.9 1.7 0 2.2.9 3.8.9 1.5 0 2.5-1.4 3.5-2.8 1.1-1.6 1.6-3.2 1.6-3.3-.1 0-3.2-1.2-3.2-4.6z" />
          <path d="M10.7 7.1c.9-1.1 1.5-2.6 1.3-4.1-1.3.1-2.9.9-3.8 2-1 1.1-1.6 2.6-1.3 4.1 1.4.1 2.9-.8 3.8-2z" />
          <text x="32" y="24" className="font-display font-semibold text-lg tracking-tight">Apple</text>
        </svg>
      )
    },
    {
      name: "Google",
      svg: (
        <svg className="w-24 h-8 fill-current" viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="24" className="font-display font-bold text-lg tracking-tight">Google</text>
        </svg>
      )
    },
    {
      name: "Microsoft",
      svg: (
        <svg className="w-28 h-8 fill-current" viewBox="0 0 120 35" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="8" width="8" height="8" />
          <rect x="9" y="8" width="8" height="8" />
          <rect x="0" y="17" width="8" height="8" />
          <rect x="9" y="17" width="8" height="8" />
          <text x="24" y="24" className="font-display font-semibold text-lg tracking-tight">Microsoft</text>
        </svg>
      )
    },
    {
      name: "Amazon",
      svg: (
        <svg className="w-26 h-8 fill-current" viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="24" className="font-display font-bold text-lg tracking-tight italic">amazon</text>
        </svg>
      )
    },
    {
      name: "Stripe",
      svg: (
        <svg className="w-24 h-8 fill-current" viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="24" className="font-display font-black text-xl tracking-tight">stripe</text>
        </svg>
      )
    },
    {
      name: "Shopify",
      svg: (
        <svg className="w-26 h-8 fill-current" viewBox="0 0 110 35" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="24" className="font-display font-extrabold text-lg tracking-tight">shopify</text>
        </svg>
      )
    },
    {
      name: "Spotify",
      svg: (
        <svg className="w-26 h-8 fill-current" viewBox="0 0 110 35" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10" cy="18" r="8" className="stroke-current stroke-2 fill-none" />
          <path d="M6 16c2-1 6-1 8 0M7 19c1.5-.7 4.5-.7 6 0M8 22c1-.5 3-.5 4 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <text x="26" y="24" className="font-display font-bold text-lg tracking-tight">Spotify</text>
        </svg>
      )
    },
    {
      name: "Adobe",
      svg: (
        <svg className="w-24 h-8 fill-current" viewBox="0 0 100 35" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 6h16v18H0z" className="fill-none stroke-current stroke-2" />
          <path d="M8 8l5 12H3z" />
          <text x="24" y="24" className="font-display font-bold text-lg tracking-tight">Adobe</text>
        </svg>
      )
    }
  ];

  return (
    <section className="py-12 bg-white/40 border-y border-border-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <h2 className="font-sans font-semibold text-xs text-gray-muted tracking-widest uppercase">
          Trusted by members at industry-leading companies
        </h2>
      </div>

      {/* Infinite scrolling slider */}
      <div className="relative w-full flex items-center overflow-hidden py-4 select-none">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div className="flex w-max items-center space-x-16 md:space-x-24 animate-marquee hover:[animation-play-state:paused]">
          {/* First loop */}
          {logos.map((logo, idx) => (
            <div
              key={`logo-1-${idx}`}
              className="text-gray-muted hover:text-dark transition-colors duration-300 transform hover:scale-105"
            >
              {logo.svg}
            </div>
          ))}
          {/* Second loop to make scroll infinite */}
          {logos.map((logo, idx) => (
            <div
              key={`logo-2-${idx}`}
              className="text-gray-muted hover:text-dark transition-colors duration-300 transform hover:scale-105"
            >
              {logo.svg}
            </div>
          ))}
          {/* Third loop for buffer safety on extra wide screens */}
          {logos.map((logo, idx) => (
            <div
              key={`logo-3-${idx}`}
              className="text-gray-muted hover:text-dark transition-colors duration-300 transform hover:scale-105"
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
