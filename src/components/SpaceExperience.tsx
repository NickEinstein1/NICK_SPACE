"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Github, Linkedin, Mail } from "lucide-react";
import {
  AI_ITEMS,
  GITHUB_PROFILE_URL,
  HARDWARE_ITEMS,
  LINKEDIN_URL,
  MISSIONS,
  ORIGIN_CARDS,
  PUBLICATIONS,
  RELATED_REPOS,
  SCROLL_CAPTIONS,
  SITE_META,
  STATS,
  TECH_STACK,
} from "@/data/portfolio";
import { mountSpaceEngine } from "@/lib/space-engine";
import { BinaryPortrait } from "@/components/BinaryPortrait";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function SpaceExperience() {
  useEffect(() => {
    const cleanup = mountSpaceEngine();
    return cleanup;
  }, []);

  return (
    <>
      <canvas id="c" />
      <div className="vig" />
      <div id="veil" />

      <div id="svWrap">
        <BinaryPortrait id="svArt" autoObserve={false} />
      </div>

      <div id="code">
        <header>
          <span>LIVE SOURCE · GALAXY &amp; FLIGHT DYNAMICS</span>
          <span id="cmeta">REAL UNITS</span>
        </header>
        <div id="cbody">
          <pre id="cpre" />
        </div>
        <div id="clive" />
      </div>

      <div id="ap">
        <button id="apPlay" type="button" title="Pause / resume autopilot">
          ⏸
        </button>
        <div id="apInfo">
          <small id="apLbl">LAUNCH SEQUENCE</small>
          <div id="apBar">
            <i id="apFill" />
          </div>
        </div>
        <button id="apCode" type="button" title="Show the live source">
          &lt;/&gt;
        </button>
        <span className="ap-spd" title="Constant 1× playback speed">
          1×
        </span>
        <button id="apNext" type="button" title="Next chapter">
          ⏭
        </button>
      </div>

      <canvas id="ck" />

      <div id="sub">
        <small>CAPTAIN KAEL ORION · TRANSMISSION</small>
        <span id="subt" />
      </div>

      <button id="vbtn" type="button">
        🔊 HEAR THE CAPTAIN
      </button>

      <div id="stag">
        <small>KO-1 · NEURON-CLASS STARSHIP</small>
        <b>Hardware × Intelligence vessel</b>
        <span>Standing by above the Andromeda Galaxy…</span>
      </div>

      <div id="tag">
        <b>NAIROBI, KENYA</b>
        1.2864° S · 36.8172° E · 1,795 M
      </div>

      <div id="tag2">
        <b>SILICON VALLEY, CALIFORNIA</b>
        37.3861° N · 122.0839° W · BUILDING HERE
      </div>

      <div className="hud">
        <Link href="#home">
          <b>KAEL ORION</b> // HW × AI
        </Link>
        <span id="dist">2,537,000 LY</span>
      </div>

      <div className="bar">
        <i id="bar" />
      </div>

      {SCROLL_CAPTIONS.map((cap, i) => {
        const dataProps: Record<string, string> = {
          [`data-${cap.attr}`]: `${cap.range[0]},${cap.range[1]}`,
        };
        return (
          <div
            key={`${cap.attr}-${i}`}
            className={`cap ${cap.low ? "low" : ""}`.trim()}
            {...dataProps}
          >
            <div>
              <small>{cap.eyebrow}</small>
              <h2>
                {cap.headingLines.map((line, li) => (
                  <span key={line}>
                    {line}
                    {li < cap.headingLines.length - 1 && <br />}
                  </span>
                ))}
              </h2>
              <p>{cap.body}</p>
            </div>
          </div>
        );
      })}

      <div id="spacer" />

      <main className="portfolio-main">
        <section className="portfolio-section hero" id="home">
          <div className="hl">
            <small>▲ TRANSMISSION RECEIVED · LANDING COMPLETE</small>
            <h1>
              KAEL
              <br />
              ORION
            </h1>
            <p>
              Hardware engineer. AI engineer.{" "}
              <em>
                I build the chips that think and the models that fit inside them.
              </em>
            </p>
            <div className="btns">
              <a className="btn" href="#work">
                Explore missions
              </a>
              <a className="btn alt" href="#descent">
                Who I am ↓
              </a>
              <a className="btn" href="#contact">
                Open channel
              </a>
            </div>
            <div className="btns" style={{ marginTop: "14px" }}>
              <a className="btn or" href="#publications">
                <BookOpen className="h-4 w-4" />
                Publications
              </a>
              <a
                className="btn"
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                className="btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
          <BinaryPortrait id="heroArt" autoObserve />
        </section>

        <div id="descent" style={{ height: "560vh" }} />
        <div id="path" style={{ height: "520vh" }} />
        <div id="wormhole" style={{ height: "640vh" }} />

        <section className="portfolio-section" id="origin">
          <h3 className="t">{"// 00 · Origin"}</h3>
          <Reveal>
            <h2 className="s">
              Born in the Silicon Savannah.
              <br />
              Building in Silicon Valley.
            </h2>
          </Reveal>

          <Reveal>
            <figure className="idc">
              <img
                src="/images/captain-full.jpg"
                alt="Captain Kael Orion, full frame"
                width={1400}
                height={1400}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>CAPTAIN · KO-1</span>
                <span>FULL FRAME · 1400 × 1400 PX</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="card-grid">
            {ORIGIN_CARDS.map((card) => (
              <TiltCard key={card.id}>
                <div>
                  <div className="id">{card.label}</div>
                  <h5>{card.title}</h5>
                  <p>{card.description}</p>
                </div>
                <div className="chips">
                  {card.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </Reveal>
        </section>

        <section className="portfolio-section" id="duality">
          <h3 className="t">{"// 01 · Dual core"}</h3>
          <Reveal>
            <h2 className="s">
              Two disciplines.
              <br />
              One nervous system.
            </h2>
          </Reveal>

          <Reveal className="duo">
            <div className="pane">
              <div className="k">SILICON</div>
              <h4>Hardware</h4>
              <ul>
                {HARDWARE_ITEMS.map((item) => (
                  <li key={item.name}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--fg)] underline decoration-[var(--ln)] underline-offset-4 transition hover:text-[var(--cy)]"
                      >
                        {item.name} ↗
                      </a>
                    ) : (
                      item.name
                    )}
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="core" aria-hidden="true">
              <i />
            </div>

            <div className="pane ai">
              <div className="k">SYNAPSE</div>
              <h4>AI Engineering</h4>
              <ul>
                {AI_ITEMS.map((item) => (
                  <li key={item.name}>
                    {item.name}
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="portfolio-section" id="work">
          <h3 className="t">{"// 02 · Missions · GitHub"}</h3>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="s" style={{ marginBottom: 0 }}>
              Real builds.
              <br />
              Shipped in public.
            </h2>
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn alt mb-2"
            >
              <Github className="h-4 w-4" />
              All 30 repos on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal className="card-grid mt-10">
            {MISSIONS.map((mission) => (
              <TiltCard key={mission.slug}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="id">{mission.code}</div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--cy)] uppercase">
                      {mission.language}
                    </span>
                  </div>
                  <h5>
                    <a
                      href={mission.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[var(--cy)]"
                    >
                      {mission.title}
                    </a>
                  </h5>
                  <p>{mission.summary}</p>
                </div>
                <div>
                  <div className="chips">
                    {mission.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--ln)] pt-4 font-mono text-[10px] tracking-[0.2em]">
                    <Link
                      href={`/missions/${mission.slug}`}
                      className="text-[var(--cy)] transition hover:underline"
                    >
                      VIEW DOSSIER →
                    </Link>
                    <a
                      href={mission.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--dim)] transition hover:text-[var(--fg)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      SOURCE
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </Reveal>

          <Reveal className="mt-10 border border-[var(--ln)] bg-[var(--glass)] p-6 backdrop-blur-md">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.24em] text-[var(--or)]">
              <span>{"// SYSTEMS, C PORTFOLIO & DEPLOYED BUILDS"}</span>
              <span className="text-[var(--dim)]">GITHUB.COM/NICKEINSTEIN1</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {RELATED_REPOS.map((repo) => (
                <div
                  key={repo.name}
                  className="flex flex-col justify-between border border-[var(--ln)]/80 bg-[rgba(2,5,18,0.68)] p-4 transition hover:border-[var(--cy)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate font-bold text-[var(--fg)] transition hover:text-[var(--cy)]"
                      >
                        {repo.name}
                      </a>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
                      {repo.description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
                    <span className="text-[var(--or)]">{repo.language}</span>
                    <div className="flex items-center gap-3">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--cy)] transition hover:underline"
                        >
                          LIVE ↗
                        </a>
                      )}
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--dim)] transition hover:text-[var(--fg)]"
                      >
                        REPO ↗
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="portfolio-section" id="publications">
          <h3 className="t">{"// 03 · Publications · Zenodo"}</h3>
          <Reveal>
            <h2 className="s">
              Research papers.
              <br />
              Open &amp; peer-accessible.
            </h2>
          </Reveal>

          <Reveal className="flex flex-col gap-5">
            {PUBLICATIONS.map((pub) => (
              <article
                key={pub.id}
                className="group border border-[var(--ln)] bg-[var(--glass)] p-6 backdrop-blur-md transition duration-300 hover:border-[var(--cy)] hover:shadow-[0_0_50px_rgba(77,243,255,0.14)] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.22em]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[var(--or)]">{pub.code}</span>
                    <span className="text-[var(--ln)]">|</span>
                    <span className="text-[var(--cy)]">{pub.type}</span>
                    <span className="text-[var(--ln)]">|</span>
                    <span className="text-[var(--dim)]">{pub.date}</span>
                  </div>
                  <span className="border border-[var(--ln)] px-2 py-0.5 text-[10px] text-[var(--dim)]">
                    {pub.license}
                  </span>
                </div>

                <h4 className="mt-4 text-xl font-bold leading-snug tracking-[-0.02em] sm:text-2xl">
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition group-hover:text-[var(--cy)]"
                  >
                    {pub.title}
                  </a>
                </h4>

                <p className="mt-2 font-mono text-xs tracking-[0.06em] text-[var(--fg)]/80">
                  {pub.authors}
                </p>

                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[var(--dim)] sm:text-[15px]">
                  {pub.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ln)] pt-4">
                  <div className="chips" style={{ marginTop: 0 }}>
                    {pub.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-[0.14em]">
                    <span className="text-[var(--dim)]">DOI:{pub.doi}</span>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--cy)] transition hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      READ PAPER
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
        </section>

        <section className="portfolio-section" id="stats">
          <h3 className="t">{"// 04 · Telemetry"}</h3>
          <Reveal className="stat">
            {STATS.map((stat) => (
              <div key={stat.label}>
                {stat.value}
                <small>{stat.label}</small>
              </div>
            ))}
          </Reveal>
        </section>

        <div className="mq" aria-label="Technology stack">
          <div>
            {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
              <span key={`${tech}-${idx}`}>
                <b>◆</b>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <section className="portfolio-section end" id="contact">
          <h3 className="t">{"// 05 · Open channel"}</h3>
          <Reveal>
            <h2>
              Let’s build
              <br />
              the impossible.
            </h2>
          </Reveal>
          <Reveal>
            <div className="term">
              <b>$</b> ping kael.orion
              <br />
              &gt; 64 bytes · latency <i>0.8 ms</i>
              <br />
              &gt; email:{" "}
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-[var(--cy)] underline decoration-[var(--ln)] underline-offset-4 transition hover:text-[var(--fg)]"
              >
                {SITE_META.email}
              </a>
              <br />
              &gt; status: <b>accepting new missions</b>
            </div>
          </Reveal>

          <ContactForm />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={`mailto:${SITE_META.email}`} className="btn or">
              <Mail className="h-4 w-4" />
              {SITE_META.email}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn alt"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <button id="loop" type="button" className="btn alt mb-5">
          ↺ Return to Andromeda
        </button>
        <br />© 2026 KAEL ORION · FORGED FROM STARDUST &amp; SILICON
      </footer>
    </>
  );
}
