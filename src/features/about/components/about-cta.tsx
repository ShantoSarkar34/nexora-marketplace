"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Star } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { AboutReveal } from "./about-reveal";

const ctaSignals = [
  {
    icon: Sparkles,
    title: "Skill-first profiles",
    description: "See the signal before the first message.",
  },
  {
    icon: ShieldCheck,
    title: "Structured contracts",
    description: "Keep scope, status, and payment visible.",
  },
  {
    icon: Star,
    title: "Two-way reviews",
    description: "Turn completed work into lasting proof.",
  },
] as const;

export function AboutCta() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AboutReveal>
          <div className="bg-text-primary shadow-brand-950/20 dark:bg-surface-elevated relative overflow-hidden rounded-3xl px-6 py-12 text-white shadow-2xl sm:px-10 sm:py-16 lg:px-16 dark:shadow-black/30">
            <div
              aria-hidden="true"
              className="bg-brand-500/20 pointer-events-none absolute -top-28 -right-20 h-72 w-72 rounded-full blur-3xl"
            />
            <div
              aria-hidden="true"
              className="bg-accent-500/10 pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/80">
                  <Sparkles className="h-4 w-4" />
                  Your next step
                </div>

                <h2 className="mt-6 max-w-xl text-3xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl">
                  Start with a clearer signal.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
                  Whether you are hiring or looking for your next project,
                  Nexora gives both sides a shared view of what matters.
                </p>

                <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/register"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "group h-12 gap-2 px-6 text-sm font-semibold sm:text-base",
                    )}
                  >
                    Create your account
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/jobs"
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "lg" }),
                      "h-12 gap-2 border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white sm:text-base",
                    )}
                  >
                    Explore projects
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {ctaSignals.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <p className="text-sm font-semibold">{title}</p>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-white/60">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AboutReveal>
      </div>
    </section>
  );
}
