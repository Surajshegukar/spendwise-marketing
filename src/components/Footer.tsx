"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "AI Finance", href: "#ai" },
        { name: "Pricing Plans", href: "#pricing" },
        { name: "Reviews", href: "#reviews" },
        { name: "Roadmap", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blog Posts", href: "#" },
        { name: "Documentation", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
        { name: "FAQ Guide", href: "#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Press Kit", href: "#" },
        { name: "Brand Assets", href: "#" },
        { name: "Contact Support", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-slate-50 border-t border-slate-200/50 py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Column: Brand & Newsletter */}
        <div className="md:col-span-5 flex flex-col space-y-6 text-left">
          <a href="#" className="flex items-center space-x-2 self-start focus:outline-none">
            <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-primary-sm">
              <svg className="w-5 h-5 text-gray-900" viewBox="0 0 24 24" fill="currentColor"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>
            </span>
            <span className="font-display font-bold text-xl tracking-tight text-dark">
              SpendWise
            </span>
          </a>

          <p className="text-xs text-gray-muted leading-relaxed max-w-sm">
            Automatically track expenses, analyze spending, receive AI-powered insights, and build smarter financial habits without lifting a finger.
          </p>

          {/* Newsletter Box */}
          <div className="flex flex-col space-y-3 max-w-sm">
            <span className="text-[10px] font-bold text-dark uppercase tracking-widest">
              Subscribe to our wealth newsletter
            </span>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 bg-white border border-border-light rounded-xl px-4 py-2.5 text-xs text-dark focus:outline-none focus:ring-1 focus:ring-primary placeholder-slate-400"
              />
              <button
                type="submit"
                className="p-3 bg-primary hover:bg-primary-light text-dark rounded-xl transition-all duration-200"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Columns: Links Catalog */}
        <div className="md:col-span-7 grid grid-cols-3 gap-6 sm:gap-8">
          {footerLinks.map((cat, idx) => (
            <div key={idx} className="flex flex-col space-y-4 text-left">
              <span className="text-[11px] font-extrabold text-dark uppercase tracking-widest">
                {cat.title}
              </span>
              <div className="flex flex-col space-y-2.5">
                {cat.links.map((link, lidx) => (
                  <a
                    key={lidx}
                    href={link.href}
                    className="text-xs text-gray-muted hover:text-dark transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="max-w-7xl mx-auto border-slate-200/50 my-10" />

      {/* Footer Bottom Row */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-muted">
        <span>© {new Date().getFullYear()} SpendWise Inc. All rights reserved.</span>

        {/* Social Links */}
        <div className="flex items-center space-x-5">
          <a href="#" className="hover:text-dark transition-colors" aria-label="Twitter">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="#" className="hover:text-dark transition-colors" aria-label="GitHub">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
          <a href="#" className="hover:text-dark transition-colors" aria-label="LinkedIn">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
