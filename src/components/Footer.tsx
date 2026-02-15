"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const footerColumns = [
    {
      title: "Excellence",
      links: [
        { text: "Operational Excellence", href: "#" },
        { text: "Digital Excellence", href: "#" },
        { text: "Smart Enterprise", href: "#" },
        { text: "Ordnungsrahmen", href: "#" },
      ],
    },
    {
      title: "Consulting",
      links: [
        { text: "KI-Strategie", href: "#" },
        { text: "Kompetenzaufbau", href: "#" },
        { text: "Implementierung", href: "#" },
        { text: "Infrastruktur", href: "#" },
      ],
    },
    {
      title: "Unternehmen",
      links: [
        { text: "Kontakt", href: "#kontakt" },
        { text: "LinkedIn", href: "#" },
        { text: "Instagram", href: "#" },
      ],
    },
    {
      title: "Rechtliches",
      links: [
        { text: "Impressum", href: "#" },
        { text: "Datenschutz", href: "#" },
        { text: "AGB", href: "#" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <footer className="w-full bg-white">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Headline */}
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="py-12">
            <h2 className="text-3xl font-medium tracking-tight leading-tight text-neutral-900 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              Strategie. Innovation.
              <br />
              Technologie.
            </h2>
          </motion.div>
        </div>

        {/* Two Column Layout with Borders */}
        <div className="border-y border-neutral-200">
          <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr_1.5fr]"
            >
              {/* Left Column - Newsletter Signup */}
              <div className="border-b border-neutral-200 py-8 lg:border-b-0 lg:border-r lg:py-8 lg:pr-8">
                <div>
                  <h3 className="mb-6 text-lg font-medium tracking-tight text-neutral-900 sm:text-xl">
                    Bleiben Sie über aktuelle Entwicklungen informiert.
                  </h3>

                  {/* Email Input with Button */}
                  <div className="mb-6 flex">
                    <input
                      type="email"
                      placeholder="Ihre E-Mail-Adresse"
                      className="flex-1 border border-r-0 border-neutral-300 bg-transparent px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-400 focus:outline-none sm:px-6 sm:py-4 sm:text-base"
                    />
                    <button
                      className="flex items-center justify-center border border-neutral-300 bg-neutral-100 px-4 transition-colors hover:bg-neutral-200 cursor-pointer sm:px-6"
                      aria-label="Abonnieren"
                    >
                      <ArrowRight className="h-5 w-5 text-neutral-900 sm:h-6 sm:w-6" />
                    </button>
                  </div>

                  <p className="text-xs text-neutral-600 sm:text-sm">
                    *Mit dem Absenden stimmen Sie dem Erhalt unseres Newsletters
                    zu. Abmeldung jederzeit möglich.
                  </p>
                </div>
              </div>

              {/* Right Column - 4 Column Links */}
              <div className="py-8 lg:py-8 lg:pl-8">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                  {footerColumns.map((column) => (
                    <div key={column.title}>
                      <h4 className="mb-4 text-sm font-medium tracking-tight text-neutral-900 sm:mb-6 sm:text-base">
                        {column.title}
                      </h4>
                      <ul className="space-y-3">
                        {column.links.map((link) => (
                          <li key={link.text}>
                            <a
                              href={link.href}
                              className="text-sm tracking-tight text-neutral-600 transition-colors hover:text-neutral-900 sm:text-base no-underline"
                            >
                              {link.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="py-8">
            {/* Logo */}
            <div className="mb-4">
              <Image
                src="/img/logo_vertikal.svg"
                alt="Strategion Logo"
                width={200}
                height={66}
                className="h-14 w-auto"
              />
            </div>

            {/* Copyright and Links */}
            <div className="flex flex-col gap-4 text-xs text-neutral-600 sm:flex-row sm:items-center sm:text-sm">
              <p>&copy; {new Date().getFullYear()} Strategion GmbH</p>
              <span className="hidden sm:inline">&middot;</span>
              <a
                href="#"
                className="transition-colors hover:text-neutral-900 no-underline"
              >
                Datenschutz
              </a>
              <span className="hidden sm:inline">&middot;</span>
              <a
                href="#"
                className="transition-colors hover:text-neutral-900 no-underline"
              >
                Impressum
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
