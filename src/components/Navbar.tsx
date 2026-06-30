"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "AI", href: "#ai" },
    { name: "Pricing", href: "#pricing" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${isScrolled ? "glass-navbar py-3 shadow-sm" : "bg-transparent py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center space-x-2 group focus:outline-none focus:ring-2 focus:ring-primary rounded-lg px-2 py-1"
            aria-label="SpendWise Home"
          >
            <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-primary-sm">
              <svg className="w-5 h-5 text-gray-900" viewBox="0 0 24 24" fill="currentColor"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" /></svg>
            </span>
            <span className="font-display font-bold text-xl tracking-tight text-dark group-hover:text-primary transition-colors duration-200">
              SpendWise
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-medium text-[15px] text-gray-muted hover:text-dark transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#login"
              className="font-sans font-semibold text-[15px] text-dark hover:text-primary-light transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg px-4 py-2"
            >
              Sign In
            </a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#download"
              className="bg-primary hover:bg-primary-light text-dark font-sans font-semibold text-[15px] px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm shadow-primary/10 hover:shadow-md hover:shadow-primary/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Download App
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-dark hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-b border-border-light shadow-lg md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans font-semibold text-lg text-dark hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-border-light" />
              <div className="flex flex-col space-y-3 pt-2">
                <a
                  href="#login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center font-sans font-semibold py-3 text-dark border border-border-light rounded-xl hover:bg-secondary/50 transition-all duration-200"
                >
                  Sign In
                </a>
                <a
                  href="#download"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center bg-primary hover:bg-primary-light text-dark font-sans font-bold py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-sm shadow-primary/10 transition-all duration-200"
                >
                  Download App
                  <ArrowUpRight className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
