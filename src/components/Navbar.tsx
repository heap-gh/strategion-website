"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Target,
  Zap,
  Building,
  LayoutGrid,
  Lightbulb,
  Users,
  Cpu,
  Server,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";

export function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = {
    Excellence: [
      {
        icon: Target,
        title: "Operational Excellence",
        description: "Prozesse intelligent automatisieren",
        href: "#",
      },
      {
        icon: Zap,
        title: "Digital Excellence",
        description: "Digitale Geschäftsmodelle entwickeln",
        href: "#",
      },
      {
        icon: Building,
        title: "Smart Enterprise",
        description: "Ganzheitlicher KI-Einsatz im Unternehmen",
        href: "#",
      },
      {
        icon: LayoutGrid,
        title: "Ordnungsrahmen",
        description: "Strukturiertes KI-Management",
        href: "#",
      },
    ],
    Consulting: [
      {
        icon: Lightbulb,
        title: "KI-Strategie",
        description: "Maßgeschneiderte AI-First-Strategie",
        href: "#",
      },
      {
        icon: Users,
        title: "Kompetenzaufbau",
        description: "Teams im Umgang mit KI befähigen",
        href: "#",
      },
      {
        icon: Cpu,
        title: "Implementierung",
        description: "Von der Strategie zur Umsetzung",
        href: "#",
      },
      {
        icon: Server,
        title: "Infrastruktur",
        description: "Technologische Grundlagen schaffen",
        href: "#",
      },
    ],
  };

  return (
    <nav className="fixed top-0 left-0 w-full px-6 sm:px-8 py-5 sm:py-7 z-50">
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Desktop Navigation */}
        <motion.div
          className="relative mx-auto hidden lg:block"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="mx-auto w-fit rounded-3xl bg-white/40 backdrop-blur-2xl border border-neutral-200/50 shadow-xl overflow-hidden">
            {/* Main Nav Bar */}
            <div className="flex items-center justify-between gap-3 pl-6 pr-4 py-3.5">
              {/* Logo */}
              <a href="#" className="flex items-center mr-8">
                <Image
                  src="/img/logo_vertikal.svg"
                  alt="Strategion Logo"
                  width={140}
                  height={46}
                  className="h-10 w-auto"
                  priority
                />
              </a>

              {/* Nav Links */}
              <div className="flex items-center gap-2">
                <button
                  onMouseEnter={() => setActiveMenu("Excellence")}
                  className="px-5 py-2.5 text-base tracking-tight font-light text-neutral-600 hover:text-neutral-900 rounded-full cursor-pointer"
                >
                  Excellence
                </button>
                <button
                  onMouseEnter={() => setActiveMenu("Consulting")}
                  className="px-5 py-2.5 text-base tracking-tight font-light text-neutral-600 hover:text-neutral-900 rounded-full cursor-pointer"
                >
                  Consulting
                </button>
                <a
                  href="#kontakt"
                  className="px-5 py-2.5 text-base tracking-tight font-light text-neutral-600 hover:text-neutral-900 rounded-full no-underline"
                  onMouseEnter={() => setActiveMenu(null)}
                >
                  Kontakt
                </a>
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center gap-2 ml-8">
                <a
                  href="mailto:kontakt@strategion.de"
                  className="px-6 py-2.5 rounded-xl bg-neutral-900 text-white text-base font-light tracking-tight hover:bg-neutral-800 no-underline transition-colors"
                  onMouseEnter={() => setActiveMenu(null)}
                >
                  Kontakt aufnehmen
                </a>
              </div>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
              {activeMenu && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-3 w-[680px]">
                      {menuItems[activeMenu as keyof typeof menuItems].map(
                        (item, index) => {
                          const Icon = item.icon;
                          return (
                            <motion.a
                              key={item.title}
                              href={item.href}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.2,
                                delay: index * 0.05,
                                ease: "easeOut",
                              }}
                              className="group flex items-start gap-4 rounded-2xl bg-white/20 backdrop-blur-2xl border border-neutral-300 p-5 hover:border-neutral-400 hover:shadow-md transition-[border-color,box-shadow] duration-200 no-underline"
                            >
                              <div className="shrink-0 rounded-xl bg-neutral-100 p-2.5">
                                <Icon className="w-5 h-5 text-neutral-700" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-base font-normal text-neutral-900 mb-0.5 group-hover:text-neutral-700 transition-colors">
                                  {item.title}
                                </h3>
                                <p className="text-sm text-neutral-600 leading-snug">
                                  {item.description}
                                </p>
                              </div>
                            </motion.a>
                          );
                        },
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Mobile Navigation */}
        <motion.div
          className="lg:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="rounded-3xl bg-white/40 backdrop-blur-2xl border border-neutral-300 shadow-xl overflow-hidden">
            {/* Mobile Nav Bar */}
            <div className="flex items-center justify-between pl-5 pr-4 py-4">
              {/* Logo */}
              <a href="#" className="flex items-center">
                <Image
                  src="/img/logo_vertikal.svg"
                  alt="Strategion Logo"
                  width={140}
                  height={46}
                  className="h-10 w-auto"
                  priority
                />
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-900 text-white cursor-pointer"
                aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>

            {/* Mobile Expanded Content */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-2">
                    <div className="space-y-4">
                      {/* Simple Links */}
                      <div className="space-y-1">
                        <a
                          href="#kontakt"
                          className="block py-2 px-2 text-sm font-medium text-neutral-900 no-underline"
                        >
                          Kontakt
                        </a>
                      </div>

                      {/* Mobile CTA */}
                      <div>
                        <a
                          href="mailto:kontakt@strategion.de"
                          className="block w-full text-center px-6 py-2.5 rounded-full bg-neutral-900 text-white text-sm font-medium no-underline"
                        >
                          Kontakt aufnehmen
                        </a>
                      </div>

                      {/* Excellence Section */}
                      <div className="pt-2 border-neutral-200">
                        <h3 className="text-sm font-bold text-neutral-900 mb-2 px-2">
                          Excellence
                        </h3>
                        <div className="space-y-2">
                          {menuItems.Excellence.map((item) => {
                            const Icon = item.icon;
                            return (
                              <a
                                key={item.title}
                                href={item.href}
                                className="flex items-start gap-3 rounded-xl bg-white/20 backdrop-blur-2xl border border-neutral-200/50 p-3 no-underline"
                              >
                                <div className="shrink-0 rounded-lg bg-neutral-100 p-2">
                                  <Icon className="w-4 h-4 text-neutral-700" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-neutral-900 mb-0.5">
                                    {item.title}
                                  </h4>
                                  <p className="text-xs text-neutral-600">
                                    {item.description}
                                  </p>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Consulting Section */}
                      <div>
                        <h3 className="text-sm font-bold text-neutral-900 mb-2 px-2">
                          Consulting
                        </h3>
                        <div className="space-y-2">
                          {menuItems.Consulting.map((item) => {
                            const Icon = item.icon;
                            return (
                              <a
                                key={item.title}
                                href={item.href}
                                className="flex items-start gap-3 rounded-xl bg-white/20 backdrop-blur-2xl border border-neutral-200/50 p-3 no-underline"
                              >
                                <div className="shrink-0 rounded-lg bg-neutral-100 p-2">
                                  <Icon className="w-4 h-4 text-neutral-700" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-semibold text-neutral-900 mb-0.5">
                                    {item.title}
                                  </h4>
                                  <p className="text-xs text-neutral-600">
                                    {item.description}
                                  </p>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}

export default Navbar;
