import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Activity,
  CheckCircle2,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { DeepSpaceGL } from "@/components/DeepSpaceGL";
import { MISSIONS, getMissionBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return MISSIONS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mission = getMissionBySlug(slug);
  if (!mission) return {};
  return {
    title: `${mission.title} (${mission.code}) — KAEL ORION`,
    description: mission.summary,
  };
}

export default async function MissionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mission = getMissionBySlug(slug);
  if (!mission) notFound();

  const index = MISSIONS.findIndex((m) => m.slug === slug);
  const nextMission = MISSIONS[(index + 1) % MISSIONS.length];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--fg)]">
      <DeepSpaceGL accent={mission.accent} />
      <div className="vig" />

      <header className="hud">
        <Link href="/#work" className="inline-flex items-center gap-2 hover:text-[var(--cy)]">
          <ArrowLeft className="h-3.5 w-3.5" />
          <b>KAEL ORION</b> // MISSIONS
        </Link>
        <span>{mission.code} · {mission.year}</span>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pb-28 pt-28">
        <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[var(--or)]">
          <span>{mission.code}</span>
          <span className="text-[var(--ln)]">|</span>
          <span className="inline-flex items-center gap-1 text-[var(--cy)]">
            <Star className="h-3.5 w-3.5" />
            {mission.stars} STARS
          </span>
          <span className="text-[var(--ln)]">|</span>
          <span className="inline-flex items-center gap-1 text-[var(--dim)]">
            <GitFork className="h-3.5 w-3.5" />
            {mission.forks} FORKS
          </span>
          <span className="text-[var(--ln)]">|</span>
          <span className="text-[var(--dim)]">{mission.year}</span>
        </div>

        <h1 className="text-[clamp(40px,8vw,92px)] font-bold leading-[0.95] tracking-[-0.04em]">
          {mission.title}
        </h1>

        <p className="mt-5 max-w-2xl text-lg font-light leading-relaxed text-[var(--dim)] sm:text-xl">
          {mission.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={mission.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <Github className="h-4 w-4" />
            View on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {mission.liveUrl && (
            <a
              href={mission.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn or"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="chips mt-6">
          {mission.chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {mission.metrics.map((metric) => (
            <div
              key={metric.label}
              className="border border-[var(--ln)] bg-[var(--glass)] p-4 backdrop-blur-md"
            >
              <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--dim)]">
                {metric.label}
              </div>
              <div className="mt-2 text-2xl font-bold tracking-tight text-[var(--cy)] sm:text-3xl">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        <section className="mt-14 border border-[var(--ln)] bg-[var(--glass)] p-7 backdrop-blur-md sm:p-9">
          <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] text-[var(--cy)]">
            <Activity className="h-3.5 w-3.5" />
            BRIEFING · {mission.role.toUpperCase()}
          </div>
          <p className="text-base leading-relaxed text-[var(--fg)]/90 sm:text-lg">
            {mission.overview}
          </p>
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="border border-[var(--ln)] bg-[var(--glass)] p-7 backdrop-blur-md">
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] text-[var(--or)]">
              <Cpu className="h-3.5 w-3.5" />
              SYSTEM ARCHITECTURE
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-[var(--dim)]">
              {mission.architecture.map((item) => (
                <li
                  key={item}
                  className="border-t border-[var(--ln)]/70 pt-3 first:border-t-0 first:pt-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-[var(--ln)] bg-[var(--glass)] p-7 backdrop-blur-md">
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] text-[var(--cy)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              VERIFIED OUTCOMES
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-[var(--fg)]/90">
              {mission.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 border-t border-[var(--ln)]/70 pt-3 first:border-t-0 first:pt-0"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--cy)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ln)] pt-8">
          <Link href="/#work" className="btn alt">
            <ArrowLeft className="h-4 w-4" />
            All missions
          </Link>
          <Link href={`/missions/${nextMission.slug}`} className="btn">
            Next: {nextMission.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
