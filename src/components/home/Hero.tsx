"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content";

const HeroField = dynamic(() => import("./HeroField"), { ssr: false });

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // three.js is decorative; load it once the page is interactive so it never
  // competes with hydration and the first paint of the headline.
  const [field, setField] = useState(false);
  useEffect(() => {
    const start = () => setField(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} className="relative isolate flex flex-col overflow-hidden" aria-labelledby="hero-title">
      <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: fieldOpacity }} aria-hidden>
        <div className="absolute inset-0 opacity-30">{field && <HeroField />}</div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-ink)_0%,transparent_45%,transparent_80%,var(--color-ink)_100%)]" />
      </motion.div>

      <motion.div className="shell relative flex flex-1 flex-col pt-24 pb-12 sm:pt-28 sm:pb-16" style={{ y: textY }}>
        <motion.p
          className="label mb-5 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-signal" />
          </span>
          Senior Product Designer · Research & interaction design
        </motion.p>

        <h1 id="hero-title" className="font-display max-w-[19ch] text-[clamp(2.5rem,6.4vw,6.75rem)] leading-[0.98] tracking-[-0.01em]">
          {profile.thesis}
        </h1>

        <div className="mt-7 grid gap-6 border-t border-line pt-5 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <p className="max-w-xl text-[17px] leading-relaxed text-paper/80">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-[15px]">
              <Link href="/work/lynx/" className="rounded-full bg-signal px-5 py-3 font-medium text-ink">Read Lynx</Link>
              <Link href="/work/icentral/" className="rounded-full border border-line-strong px-5 py-3 font-medium text-paper">Read iCentral</Link>
              <Link href="/resume/" className="underline decoration-paper/40 underline-offset-4">View resume →</Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-[14px] sm:col-span-4 sm:col-start-8">
            <div>
              <dt className="label mb-2">Now</dt>
              <dd>{profile.employer}</dd>
            </div>
            <div>
              <dt className="label mb-2">Based</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
          <a
            href="#work"
            className="label hidden items-end justify-end gap-2 !text-paper sm:col-span-2 sm:flex"
            data-cursor="Follow"
          >
            Selected work
            <motion.span
              aria-hidden
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
