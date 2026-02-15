"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const easeOut = [0.16, 1, 0.3, 1] as const;

interface Stat {
  value: string;
  label: string;
}

interface Feature {
  title: string;
  description: string;
  capabilities: string[];
  stats: Stat[];
}

const features: Feature[] = [
  {
    title: "Operational Excellence",
    description:
      "Geschäftsprozesse kontinuierlich hinterfragen, verschlanken und intelligent automatisieren. Der gezielte Einsatz von KI schafft mehr Effizienz, Transparenz, Qualität und Geschwindigkeit entlang der gesamten Wertschöpfungskette.",
    capabilities: [
      "Prozessanalyse & -optimierung",
      "Intelligente Automatisierung",
      "KI-gestützte Qualitätssicherung",
      "Supply-Chain-Transformation",
    ],
    stats: [
      { value: "34%", label: "Reduktion der Durchlaufzeiten" },
      { value: "92%", label: "Prognosegenauigkeit" },
      { value: "3x", label: "Schnellere Entscheidungsfindung" },
    ],
  },
  {
    title: "Digital Excellence",
    description:
      "Entwicklung digitaler, datengetriebener Geschäftsmodelle, smarter Services und skalierbarer Lösungen. Im digitalen Wettbewerb nicht nur Schritt halten, sondern aktiv neue Potenziale erschließen.",
    capabilities: [
      "Digitale Geschäftsmodelle",
      "Plattformstrategien & Ökosysteme",
      "Smarte Produkte & Services",
      "Data Monetarisierung",
    ],
    stats: [
      { value: "120M€", label: "Identifiziertes Umsatzpotenzial" },
      { value: "2.000+", label: "Befähigte Mitarbeitende" },
      { value: "18", label: "Monate bis zum Go-Live" },
    ],
  },
  {
    title: "Smart Enterprise",
    description:
      "Mit unserem strukturierten Framework vereinen wir alle notwendigen Ebenen für den nachhaltigen KI-Einsatz: Strategie, Kompetenz, Implementierung und Infrastruktur – ganzheitlich und nachhaltig.",
    capabilities: [
      "KI-Strategie & Roadmap",
      "Kompetenzaufbau & Change Management",
      "Use-Case-Implementierung",
      "Infrastruktur & Governance",
    ],
    stats: [
      { value: "45+", label: "Priorisierte Use Cases" },
      { value: "87%", label: "Reduktion der Fehlerquote" },
      { value: "4", label: "Ebenen des Frameworks" },
    ],
  },
];

export function Features2(): ReactNode {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 6000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = (index: number) => {
    setActiveIndex(index);
    startAutoPlay();
  };

  const active = features[activeIndex];

  return (
    <section className="w-full bg-white px-4 py-20 sm:px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <motion.div
          className="mb-20 md:mb-28"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
            Unsere Leistungsbereiche
          </p>
          <h2 className="max-w-3xl text-3xl font-normal leading-tight tracking-tight text-neutral-900 md:text-4xl lg:text-[3.25rem]">
            Die Zukunft erfolgreicher Unternehmen liegt in der intelligenten
            Verbindung von effizienten Prozessen und digitalen
            Geschäftsmodellen.
          </h2>
        </motion.div>

        {/* Tab Navigation */}
        <div className="mb-16 border-b border-neutral-200">
          <div className="flex gap-0">
            {features.map((feature, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.button
                  key={feature.title}
                  onClick={() => handleClick(index)}
                  className="relative cursor-pointer px-6 pb-5 text-left first:pl-0"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: easeOut,
                  }}
                >
                  <span
                    className={`text-sm font-medium transition-colors duration-300 md:text-base ${
                      isActive ? "text-neutral-900" : "text-neutral-400 hover:text-neutral-600"
                    }`}
                  >
                    {feature.title}
                  </span>

                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ left: index === 0 ? 0 : 24 }}
                      layoutId="activeTab"
                      transition={{ duration: 0.4, ease: easeOut }}
                    >
                      <div className="h-full w-full bg-[#b50063]" />
                      {/* Progress within tab */}
                      <motion.div
                        className="absolute inset-0 origin-left bg-neutral-900/10"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        key={activeIndex}
                        transition={{ duration: 6, ease: "linear" }}
                      />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: easeOut }}
          >
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
              {/* Left: Description & Capabilities */}
              <div>
                <div className="mb-10 flex items-baseline gap-4">
                  <span className="text-6xl font-extralight tabular-nums tracking-tight text-neutral-300 md:text-7xl">
                    0{activeIndex + 1}
                  </span>
                  <div className="h-px flex-1 bg-neutral-200" />
                </div>

                <p className="mb-10 text-lg leading-relaxed text-neutral-500 md:text-xl">
                  {active.description}
                </p>

                <div className="space-y-0">
                  {active.capabilities.map((capability, i) => (
                    <motion.div
                      key={capability}
                      className="group flex items-center justify-between border-b border-neutral-200 py-4"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: i * 0.08,
                        ease: easeOut,
                      }}
                    >
                      <span className="text-sm font-medium text-neutral-700 md:text-base">
                        {capability}
                      </span>
                      <ArrowRight className="h-4 w-4 -translate-x-2 text-neutral-300 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-[#b50063] group-hover:opacity-100" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: Stats */}
              <div className="flex flex-col justify-center">
                <div className="space-y-12 md:space-y-16">
                  {active.stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.15 + i * 0.1,
                        ease: easeOut,
                      }}
                    >
                      <span className="block text-5xl font-light tabular-nums tracking-tight text-neutral-900 md:text-6xl lg:text-7xl">
                        {stat.value}
                      </span>
                      <span className="mt-2 block text-sm text-neutral-400 md:text-base">
                        {stat.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
