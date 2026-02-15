"use client";

import { motion } from "motion/react";
import { useState } from "react";
import Image from "next/image";

export function Contact() {
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="kontakt" className="w-full bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Company Info */}
          <div className="flex flex-col justify-between">
            {/* Top Section */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-4 text-2xl font-normal text-neutral-900 sm:text-3xl"
              >
                Bereit für die
                <br />
                KI-Transformation?
              </motion.h2>
            </div>

            {/* Bottom Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-24 space-y-8 lg:mt-0"
            >
              {/* Logo */}
              <div className="flex items-center gap-3">
                <Image
                  src="/img/logo_vertikal.svg"
                  alt="Strategion Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto"
                />
              </div>

              {/* Address and Social Links */}
              <div className="space-y-4">
                <div className="text-sm text-neutral-600">
                  <p>Strategion GmbH</p>
                  <p>kontakt@strategion.de</p>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-neutral-600">
                  <a
                    href="#"
                    className="transition-colors hover:text-neutral-900 no-underline"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="transition-colors hover:text-neutral-900 no-underline"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mb-12 text-5xl font-normal text-neutral-900 sm:text-6xl lg:mb-16 lg:text-7xl"
            >
              Kontakt
            </motion.h1>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              {/* First Name and Last Name */}
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <input
                    type="text"
                    placeholder="Vorname"
                    className="w-full border-b border-neutral-300 bg-transparent pb-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#b50063]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Nachname"
                    className="w-full border-b border-neutral-300 bg-transparent pb-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#b50063]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  placeholder="E-Mail"
                  className="w-full border-b border-neutral-300 bg-transparent pb-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#b50063]"
                />
              </div>

              {/* Company */}
              <div>
                <input
                  type="text"
                  placeholder="Unternehmen"
                  className="w-full border-b border-neutral-300 bg-transparent pb-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#b50063]"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  placeholder="Ihre Nachricht..."
                  rows={1}
                  className="w-full resize-none border-b border-neutral-300 bg-transparent pb-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-[#b50063]"
                />
              </div>

              {/* Privacy Agreement */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setAgreed(!agreed)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    agreed
                      ? "border-[#b50063] bg-[#b50063]"
                      : "border-neutral-400 bg-transparent"
                  }`}
                >
                  {agreed && (
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </button>
                <label className="text-sm text-neutral-600">
                  Ich habe die{" "}
                  <a
                    href="#"
                    className="underline transition-colors hover:text-[#b50063]"
                  >
                    Datenschutzerklärung
                  </a>{" "}
                  gelesen und verstanden.
                </label>
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#b50063] px-12 py-4 text-base font-medium text-white transition-all hover:scale-105 cursor-pointer"
                >
                  Absenden
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
