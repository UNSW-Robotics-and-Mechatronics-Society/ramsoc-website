"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { BarChart3, Calendar, Mail, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { CURRENT_SPONSORS } from "@/features/sponsors/data";

const ease = [0.22, 1, 0.36, 1] as const;

const currentSponsors = CURRENT_SPONSORS;

const stats = [
  { icon: Users, value: "600+", label: "Active Members" },
  { icon: Calendar, value: "41", label: "Annual Events" },
  { icon: BarChart3, value: "100k+", label: "Monthly Social Views" },
  { icon: TrendingUp, value: "20.3%", label: "Female Engagement Growth" },
];

export default function SponsorsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <main className="bg-white">
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="bg-primary-950 relative flex min-h-[70vh] items-center overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 -z-0"
          style={{ scale: heroScale }}
        >
          <Image
            src="/team/hero.webp"
            alt="RAMSoc team"
            fill
            className="object-cover"
            priority
            quality={90}
          />
        </motion.div>
        <div className="bg-primary-700/50 absolute inset-0" />
        <div className="bg-primary-950/40 absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-white to-transparent" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-32 md:px-12 lg:px-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="text-primary-400 mb-4 block text-xs font-bold tracking-[0.3em] uppercase"
          >
            // Partner With Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="text-7xl font-bold text-white md:text-8xl lg:text-9xl"
          >
            Our
            <br />
            <span className="text-primary-400">Sponsors</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.35 }}
            className="bg-primary-400 my-6 h-1.5 w-16 origin-left"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.45 }}
            className="max-w-md text-base leading-relaxed text-white/60"
          >
            Connect with the next generation of robotics and mechatronics
            engineers at UNSW.
          </motion.p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="relative overflow-hidden border-b border-neutral-200 bg-white py-16">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-2 gap-0 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative border-l border-neutral-200 px-6 py-6 first:border-l-0 lg:px-8"
              >
                <stat.icon
                  size={18}
                  strokeWidth={1.5}
                  className="text-primary-500 group-hover:text-primary-400 mb-4"
                />
                <div className="text-primary-950 mb-1 text-3xl font-black tracking-tight md:text-4xl lg:text-7xl">
                  {stat.value}
                </div>
                <div className="text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Current Sponsors ── */}
      <section className="text-primary-950 relative overflow-hidden bg-white py-28 md:py-36">
        {/* Decorative lines */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-[25%] h-full w-px bg-neutral-100" />
          <div className="absolute top-0 left-[75%] h-full w-px bg-neutral-100" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <span className="text-primary-500 mb-4 block text-xs font-bold tracking-[0.3em] uppercase">
              // 01 — Current Partners
            </span>
            <h2 className="text-5xl font-bold md:text-6xl lg:text-8xl">
              Our
              <br />
              <span className="text-primary-500">Partners</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-px bg-neutral-100 md:grid-cols-4">
            {currentSponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Link
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:bg-primary-50/50 flex aspect-square items-center justify-center bg-white p-8 transition-colors"
                >
                  <Image
                    src={sponsor.logo}
                    alt={`${sponsor.name} logo`}
                    width={120}
                    height={120}
                    className="object-contain transition-all duration-300"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative large number */}
        <motion.span
          className="text-primary-500/5 pointer-events-none absolute right-8 bottom-12 hidden text-[12rem] leading-none font-black select-none lg:block xl:right-20 xl:text-[16rem]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          01
        </motion.span>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-[#030a18] py-28 text-white md:py-36">
        <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl"
          >
            <span className="text-primary-400 mb-4 block text-xs font-bold tracking-[0.3em] uppercase">
              // 02 — Get In Touch
            </span>
            <h2 className="mb-6 text-5xl font-bold md:text-6xl">
              Ready to <span className="text-primary-400">Partner</span>?
            </h2>
            <p className="mb-10 text-base leading-relaxed text-white/40">
              Join leading organizations in supporting the next generation of
              mechatronics engineers. Contact us to discuss customized
              sponsorship packages.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:industry@ramsocunsw.org?subject=Sponsorship Inquiry"
                className="group hover:text-primary-400 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-white uppercase transition-colors"
              >
                <span className="bg-primary-500 group-hover:bg-primary-400 flex size-12 items-center justify-center text-white transition-colors">
                  <Mail size={18} />
                </span>
                Email Us
              </a>
            </div>
            <p className="mt-10 text-xs tracking-wider text-white/20">
              industry@ramsocunsw.org — University of New South Wales,
              Kensington, NSW 2052
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
