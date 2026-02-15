"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";

const easeOut = [0.16, 1, 0.3, 1] as const;

interface Project {
  tag: string;
  title: string;
  description: string;
  image: string;
  size: "large" | "medium" | "small";
}

const projects: Project[] = [
  {
    tag: "Digitale Transformation",
    title: "KI-gestützte Prozessoptimierung für einen DAX-Konzern",
    description:
      "Neugestaltung der gesamten Supply-Chain-Planung durch Machine-Learning-Modelle. Reduktion der Durchlaufzeiten um 34 % und Steigerung der Prognosegenauigkeit auf über 92 %.",
    image: "/img/projects/project-1.webp",
    size: "large",
  },
  {
    tag: "Smart Enterprise",
    title: "Aufbau einer Data-Driven Organisation im Mittelstand",
    description:
      "Entwicklung einer unternehmensweiten Datenstrategie und Implementierung einer Self-Service-Analytics-Plattform für 2.000+ Mitarbeitende.",
    image: "/img/projects/project-2.webp",
    size: "medium",
  },
  {
    tag: "Operational Excellence",
    title: "Automatisierung im Finanzwesen",
    description:
      "End-to-End-Automatisierung von Buchhaltungsprozessen mit intelligenter Dokumentenerkennung.",
    image: "/img/projects/project-3.webp",
    size: "small",
  },
  {
    tag: "Digital Excellence",
    title: "Plattformstrategie für einen Energieversorger",
    description:
      "Konzeption und Umsetzung eines digitalen Kundenportals mit KI-basierter Verbrauchsanalyse und personalisierten Empfehlungen.",
    image: "/img/projects/project-4.webp",
    size: "small",
  },
  {
    tag: "Strategie & Innovation",
    title: "New Business Design für die Automobilindustrie",
    description:
      "Identifikation und Validierung neuer datengetriebener Geschäftsmodelle im Bereich Connected Mobility mit einem Umsatzpotenzial von 120 Mio. €.",
    image: "/img/projects/project-5.webp",
    size: "medium",
  },
  {
    tag: "KI-Implementierung",
    title: "Intelligente Qualitätskontrolle in der Fertigung",
    description:
      "Einsatz von Computer Vision zur Echtzeit-Fehlererkennung in der Produktionslinie. Fehlerquote um 87 % reduziert.",
    image: "/img/projects/project-6.webp",
    size: "large",
  },
  {
    tag: "Change Management",
    title: "KI-Readiness-Programm für 5.000 Mitarbeitende",
    description:
      "Konzeption und Durchführung eines unternehmensweiten Upskilling-Programms zur Verankerung von KI-Kompetenz auf allen Hierarchieebenen.",
    image: "/img/projects/project-5.webp",
    size: "small",
  },
  {
    tag: "Operational Excellence",
    title: "Predictive Maintenance in der Chemieindustrie",
    description:
      "Implementierung einer KI-basierten Vorhersageplattform für Anlagenwartung. Ungeplante Stillstandzeiten um 62 % reduziert, Wartungskosten um 28 % gesenkt.",
    image: "/img/projects/project-3.webp",
    size: "medium",
  },
  {
    tag: "Digital Excellence",
    title: "AI-Powered Customer Journey für einen Versicherer",
    description:
      "Entwicklung einer vollständig personalisierten digitalen Kundenreise mit KI-gestützter Bedarfsanalyse, automatisierter Angebotserstellung und intelligentem Schadenmanagement.",
    image: "/img/projects/project-4.webp",
    size: "large",
  },
  {
    tag: "Smart Enterprise",
    title: "Enterprise Data Mesh für einen Logistikkonzern",
    description:
      "Aufbau einer dezentralen Datenarchitektur über 12 Geschäftsbereiche hinweg. Self-Service-Analytics für 800+ Business User ermöglicht.",
    image: "/img/projects/project-2.webp",
    size: "small",
  },
  {
    tag: "Strategie & Innovation",
    title: "KI-Strategieentwicklung für eine Landesbank",
    description:
      "Definition einer AI-First-Strategie inklusive Governance-Framework, Use-Case-Priorisierung und 3-Jahres-Roadmap mit 45 identifizierten Anwendungsfällen.",
    image: "/img/projects/project-1.webp",
    size: "medium",
  },
  {
    tag: "KI-Implementierung",
    title: "Intelligenter Dokumentenworkflow im Gesundheitswesen",
    description:
      "Automatisierte Verarbeitung von Patientenakten und Befunden mittels NLP. Bearbeitungszeit pro Vorgang von 25 auf 4 Minuten reduziert.",
    image: "/img/projects/project-6.webp",
    size: "small",
  },
];

const COLLAPSED_HEIGHT = 900;

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const height =
    project.size === "large"
      ? "h-[520px]"
      : project.size === "medium"
        ? "h-[400px]"
        : "h-[300px]";

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-2xl ${height} mb-4 break-inside-avoid cursor-pointer`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: easeOut,
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-all duration-500 group-hover:from-black/95 group-hover:via-black/50" />

      {/* Content */}
      <div className="relative flex h-full flex-col justify-end p-6 sm:p-8">
        {/* Tag */}
        <span className="mb-4 w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
          {project.tag}
        </span>

        {/* Title */}
        <h3 className="mb-2 text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>

        {/* Description - revealed on hover */}
        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:max-h-40 group-hover:opacity-100">
          <p className="pt-1 text-sm leading-relaxed text-white/70">
            {project.description}
          </p>
        </div>

        {/* Arrow indicator */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm font-medium text-white/60 transition-colors duration-300 group-hover:text-white">
            Case Study lesen
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:bg-[#b50063] group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects(): ReactNode {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [fullHeight, setFullHeight] = useState(0);

  useEffect(() => {
    if (!contentRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setFullHeight(entry.contentRect.height);
    });
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white px-4 py-16 sm:px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <motion.div
          className="mb-12 max-w-2xl md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#b50063] uppercase">
            Ausgewählte Projekte
          </span>
          <h2 className="mb-4 text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl lg:text-5xl">
            Ergebnisse, die für sich sprechen
          </h2>
          <p className="text-base leading-relaxed text-neutral-500 md:text-lg">
            Ein Auszug unserer Arbeit mit führenden Unternehmen – von der
            Strategieentwicklung bis zur operativen Umsetzung.
          </p>
        </motion.div>

        {/* Masonry Grid with smooth height animation */}
        <div className="relative">
          <motion.div
            className="overflow-hidden"
            animate={{ height: expanded ? fullHeight : COLLAPSED_HEIGHT }}
            initial={false}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          >
            <div
              ref={contentRef}
              className="columns-1 gap-4 md:columns-2 lg:columns-3"
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </motion.div>

          {/* Fade overlay — smooth transition */}
          <motion.div
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-white via-white/80 to-transparent"
            animate={{ opacity: expanded ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Show more / less button */}
        <div className="relative z-10 mt-2 flex justify-center">
          <motion.button
            onClick={() => setExpanded((prev) => !prev)}
            className="group flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-neutral-700 shadow-sm transition-all duration-300 hover:border-[#b50063]/30 hover:text-[#b50063] hover:shadow-md"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>{expanded ? "Weniger anzeigen" : "Mehr Projekte anzeigen"}</span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
