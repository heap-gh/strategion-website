"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export function SocialProof5() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Strategion hat uns geholfen, KI nicht nur als Werkzeug, sondern als strategischen Vorteil zu nutzen. Die Zusammenarbeit war professionell und zielgerichtet.",
      name: "Vorname Nachname",
      title: "CTO @ Stotax",
      initials: "VN",
      color: "#b50063",
    },
    {
      quote:
        "Durch die KI-Strategie von Strategion konnten wir unsere Prozesse um 40% effizienter gestalten. Ein echter Gamechanger für unser Unternehmen.",
      name: "Vorname Nachname",
      title: "Geschäftsführerin @ Natus",
      initials: "VN",
      color: "#bc9e78",
    },
    {
      quote:
        "Von der Analyse bis zur Implementierung — Strategion hat unser Team befähigt, KI eigenständig und verantwortungsvoll einzusetzen.",
      name: "Vorname Nachname",
      title: "Head of Innovation @ LivEye",
      initials: "VN",
      color: "#d4a8c0",
    },
    {
      quote:
        "Die ganzheitliche Herangehensweise von Strategion hat uns überzeugt. Wir sind jetzt bestens aufgestellt für die digitale Zukunft.",
      name: "Vorname Nachname",
      title: "Vorstand @ Köster",
      initials: "VN",
      color: "#c9b496",
    },
  ];

  const companies = [
    { name: "Stotax", logo: "/logos/stotax.svg" },
    { name: "Natus", logo: "/logos/natus.svg" },
    { name: "LivEye", logo: "/logos/liveye.svg" },
    { name: "Köster", logo: "/logos/koester.svg" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="w-full bg-neutral-50 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-16">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-16 text-4xl font-medium leading-tight text-neutral-900 sm:text-5xl lg:mb-20 lg:text-6xl"
        >
          Vertraut von führenden
          <br />
          Unternehmen
        </motion.h2>

        {/* Testimonial Section */}
        <div className="mb-16 grid gap-8 lg:mb-20 lg:grid-cols-2 lg:gap-12">
          {/* Left - Avatars */}
          <div className="flex items-center justify-start gap-4 lg:gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                  scale: activeIndex === index ? 1.1 : 0.9,
                  opacity: activeIndex === index ? 1 : 0.6,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative"
              >
                {/* Avatar */}
                <div
                  className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
                  style={{
                    backgroundColor:
                      activeIndex === index
                        ? `${testimonial.color}20`
                        : "#e5e5e5",
                  }}
                >
                  <span
                    className="select-none text-sm font-semibold sm:text-base lg:text-lg"
                    style={{
                      color:
                        activeIndex === index
                          ? testimonial.color
                          : "#a3a3a3",
                    }}
                  >
                    {testimonial.initials}
                  </span>
                </div>

                {/* Circular Progress */}
                {activeIndex === index && (
                  <svg
                    className="absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] -rotate-90"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="48"
                      fill="none"
                      stroke={testimonial.color}
                      strokeWidth="1.5"
                      opacity="0.2"
                    />
                    <motion.circle
                      key={`progress-${activeIndex}`}
                      cx="50"
                      cy="50"
                      r="48"
                      fill="none"
                      stroke={testimonial.color}
                      strokeWidth="1.5"
                      strokeDasharray={`${2 * Math.PI * 48}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 10, ease: "linear" }}
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </motion.div>
            ))}
          </div>

          {/* Right - Testimonial Content */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <blockquote className="mb-6 text-xl leading-relaxed text-neutral-700">
                  &ldquo;{testimonials[activeIndex].quote}&rdquo;
                </blockquote>
                <div className="text-base font-medium text-neutral-900 sm:text-lg">
                  {testimonials[activeIndex].name},{" "}
                  <span className="text-neutral-600">
                    {testimonials[activeIndex].title}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Company Names */}
        <div className="flex items-center justify-between gap-6 lg:gap-8">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center"
            >
              <span className="text-lg font-semibold tracking-tight text-neutral-300 transition-colors duration-300 hover:text-neutral-500 sm:text-xl md:text-2xl">
                {company.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
