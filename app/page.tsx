import Image from "next/image";
import type { ComponentType, CSSProperties } from "react";

import CopyEmail from "@/components/CopyEmail";
import {
  Arrow,
  Camera,
  Cart,
  CurvyArrow,
  Fingerprint,
  GradCap,
  IdCard,
  Loop,
  PaperPlane,
  Phone,
  Sparkle,
  Squiggle,
  Swoosh,
  Tick,
} from "@/components/Doodles";
import LocalTime from "@/components/LocalTime";
import SiteHeader from "@/components/SiteHeader";
import {
  caseStudies,
  certifications,
  education,
  hostOf,
  jobs,
  links,
  profile,
  projects,
  stack,
  stats,
  type CaseStudy,
  type Project,
} from "@/lib/data";
import portrait from "@/public/portrait.jpg";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-ink px-4 py-2 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />
        <Proof />
        <Work />
        <SideProjects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-14 px-5 pt-12 pb-20 md:grid-cols-12 md:gap-8 md:px-8 md:pt-20 md:pb-28">
      <div className="flex flex-col justify-center gap-6 md:col-span-7">
        <h1 className="font-hand text-[clamp(2.75rem,9vw,5.5rem)] leading-[1] font-semibold tracking-[-0.02em]">
          Muhammad
          <br />
          <span className="relative inline-block">
            Hamza
            <Swoosh className="absolute -bottom-3 left-0 h-5 w-[110%] text-coral md:-bottom-4 md:h-6" />
          </span>
        </h1>
        <div className="flex flex-col gap-1 pt-2">
          <p className="text-xl font-semibold md:text-2xl">
            <span className="marker marker-in">{profile.headline}</span>
          </p>
          <p className="text-graphite">
            {profile.location} · <LocalTime />
          </p>
        </div>
        <p className="max-w-[54ch] text-lg leading-relaxed md:text-xl">
          Curiosity took me from iOS to full-stack web, backend systems and
          ML. These days I build AI agents that read documents, call tools and
          know when to hand a decision to a person. Before that I shipped
          identity-verification SDKs that have verified over a million
          identities, a retail platform for one of Qatar&apos;s largest chains,
          and real-time surveillance software.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
          <LinkedInButton />
          <a href="#work" className="scribble-link text-lg font-semibold">
            See the work
          </a>
        </div>
      </div>

      <div className="group relative mx-auto w-full max-w-[17rem] md:col-span-5 md:max-w-[20rem] md:self-center">
        <div className="sketch rotate-2 p-3 pb-4 transition-transform duration-300 ease-out [--sketch-fill:var(--color-card)] group-hover:rotate-0">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-sky/90 [filter:url(#rough)]" />
          <Image
            src={portrait}
            alt="Portrait of Muhammad Hamza"
            preload
            sizes="(min-width: 768px) 20rem, 17rem"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <div aria-hidden="true" className="absolute top-10 -left-28 hidden items-start gap-1 text-pen lg:flex">
          <span className="font-hand text-lg -rotate-6">that&apos;s me</span>
          <CurvyArrow className="boil mt-4 h-9 w-12" />
        </div>
        <Sparkle className="twinkle draw-on-view absolute -top-6 -right-4 size-8 text-coral [--loop-delay:600ms]" />
        <Sparkle className="twinkle draw-on-view absolute -bottom-4 -left-5 size-5 text-pen [--loop-delay:900ms] [--twinkle-dur:1.6s]" />
      </div>
    </section>
  );
}

function LinkedInButton({ large = false }: { large?: boolean }) {
  return (
    <a
      href={links.linkedin}
      target="_blank"
      rel="noreferrer"
      className={`group sketch inline-flex items-center gap-2.5 font-hand font-semibold text-paper transition-transform duration-150 ease-out [--sketch-color:var(--color-ink)] [--sketch-fill:var(--color-ink)] hover:-rotate-1 hover:[--sketch-color:var(--color-pen)] hover:[--sketch-fill:var(--color-pen)] active:scale-[0.97] ${large ? "px-8 py-4 text-xl md:text-2xl" : "px-6 py-3.5 text-lg"}`}
    >
      Connect on LinkedIn
      <Arrow className="size-5 -rotate-45 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function Rule() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 8"
      preserveAspectRatio="none"
      className="block h-2 w-full text-ink/60"
      style={{ filter: "url(#rough)" }}
    >
      <path d="M2 4C200 2 420 6 640 3.5S900 3 998 4.5" fill="none" stroke="currentColor" strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Proof() {
  return (
    <section aria-label="In numbers" className="mx-auto max-w-6xl px-5 md:px-8">
      <Rule />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-4 md:py-16">
        {stats.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center gap-3 text-center">
            <dt className="order-2 max-w-[22ch] text-graphite">{s.label}</dt>
            <dd className="relative order-1 px-7 py-5 font-hand text-5xl leading-none font-bold md:text-6xl">
              {s.value}
              <Loop
                className={`absolute inset-0 h-full w-full ${i % 2 ? "text-pen" : "text-coral"}`}
                style={{ "--delay": `${[350, 470, 560, 620][i % 4]}ms` } as CSSProperties}
              />
            </dd>
          </div>
        ))}
      </dl>
      <ul aria-label="Stack" className="flex flex-wrap justify-center gap-2.5">
        {stack.map((item) => (
          <li key={item} className="sketch px-3 py-1 text-sm font-medium [--sketch-color:var(--color-graphite)]">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionHead({ id, title, aside }: { id: string; title: string; aside?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pt-24 pb-10 md:pt-32 md:pb-14">
      <div>
        <h2 id={id} className="font-hand text-[clamp(2.25rem,5.5vw,3.75rem)] leading-tight font-semibold tracking-[-0.01em]">
          {title}
        </h2>
        <Squiggle className="mt-1 h-3 w-28 text-coral" />
      </div>
      {aside && <p className="font-hand text-lg text-graphite">{aside}</p>}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="sketch px-3 py-1 text-sm text-graphite [--sketch-color:color-mix(in_oklab,var(--color-graphite)_45%,transparent)]">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[54ch] space-y-2.5">
      {items.map((point) => (
        <li key={point} className="grid grid-cols-[1.5rem_1fr] items-baseline leading-relaxed">
          <Arrow className="size-4 translate-y-0.5 text-coral" />
          {point}
        </li>
      ))}
    </ul>
  );
}

const studyDoodle: Record<string, ComponentType<{ className?: string }>> = {
  "Al Meera Retail OS": Cart,
  "Finger Verification SDK": Fingerprint,
  "iOS Identity Verification SDK": IdCard,
  "Askari Digital Onboarding": Phone,
  "Video Surveillance Platform": Camera,
};

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 md:px-8">
      <SectionHead id="work-title" title="Selected work" aside={`${caseStudies.length} case studies`} />
      <ol>
        {caseStudies.map((study, i) => (
          <CaseStudyRow key={study.title} study={study} tilt={i % 2 ? "rotate-1" : "-rotate-1"} />
        ))}
      </ol>
    </section>
  );
}

function CaseStudyRow({ study, tilt }: { study: CaseStudy; tilt: string }) {
  const Doodle = studyDoodle[study.title] ?? Sparkle;

  return (
    <li>
      <Rule />
      <div className="grid gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-16">
        <div className="flex flex-col gap-5 md:col-span-7">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-hand text-3xl leading-tight font-semibold md:text-4xl">{study.title}</h3>
            <p className="text-graphite">
              {study.org} · <span className="tabular-nums">{study.period}</span>
            </p>
          </div>
          <p className="max-w-[54ch] text-lg leading-relaxed">{study.summary}</p>
          {study.points.length > 0 && <Points items={study.points} />}
          <div className="mt-auto pt-2">
            <Tags items={study.stack} />
          </div>
        </div>

        <div
          className={`group sketch index-card flex flex-col gap-4 self-start py-6 pr-6 pl-14 transition-transform md:pl-16 duration-300 ease-out hover:rotate-0 md:col-span-5 md:pr-8 ${tilt}`}
        >
          <Doodle className="wiggle boil draw-on-view size-12 text-pen" />
          {study.modules ? (
            <ul className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              {study.modules.map((m) => (
                <li key={m} className="flex items-center gap-2 font-hand text-xl leading-8">
                  <Tick className="size-5 shrink-0 text-coral" />
                  {m}
                </li>
              ))}
            </ul>
          ) : (
            study.metric && (
              <div className="flex flex-col gap-2">
                <p className="font-hand text-[clamp(3.5rem,8vw,5rem)] leading-none font-bold">
                  <span className="marker">{study.metric.value}</span>
                </p>
                <p className="font-hand text-lg leading-8 text-graphite">{study.metric.label}</p>
              </div>
            )
          )}
        </div>
      </div>
    </li>
  );
}

const kindStyle: Record<Project["kind"], string> = {
  Client: "marker",
  App: "marker [--marker:var(--color-sky)]",
  Concept: "sketch px-2 [--sketch-color:var(--color-graphite)]",
};

const tilts = ["-rotate-1", "rotate-1", "rotate-[0.5deg]"];

function SideProjects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl md:px-8">
      <div className="px-5 md:px-0">
        <SectionHead id="projects-title" title="Side projects" aside={`${projects.length} builds`} />
      </div>
      <p className="flex items-center gap-2 px-5 pb-5 font-hand text-graphite md:hidden">
        Scroll for more <Arrow className="size-5" />
      </p>
      <ul className="flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto overscroll-x-contain px-5 pt-4 pb-6 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-12 md:overflow-visible md:px-0">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} tilt={tilts[i % 3]} />
        ))}
      </ul>
    </section>
  );
}

function ProjectCard({ project, tilt }: { project: Project; tilt: string }) {
  return (
    <li className="w-[80%] shrink-0 snap-start md:w-auto">
      <a href={project.link} target="_blank" rel="noreferrer" className="group flex h-full flex-col gap-4">
        <div
          className={`sketch p-2.5 pb-3 transition-transform duration-300 ease-out [--sketch-fill:var(--color-card)] group-hover:-translate-y-1 group-hover:rotate-0 group-active:scale-[0.98] group-active:duration-100 ${tilt}`}
        >
          <span aria-hidden="true" className="absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-2 bg-peach/80 [filter:url(#rough)]" />
          <Image
            src={project.image}
            alt=""
            placeholder="blur"
            sizes="(min-width: 768px) 33vw, 80vw"
            className="aspect-[16/10] w-full object-cover object-top outline -outline-offset-1 outline-black/10"
          />
        </div>
        <div className="flex items-start justify-between gap-3 px-1">
          <h3 className="font-hand text-2xl leading-tight font-semibold transition-colors duration-150 group-hover:text-pen">
            {project.title}
          </h3>
          <Arrow className="mt-1 size-5 -rotate-45 text-coral transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <div className="flex min-w-0 items-center gap-3 px-1">
          <span className={`py-0.5 text-sm font-medium ${kindStyle[project.kind]}`}>{project.kind}</span>
          <span className="text-sm text-graphite wrap-anywhere">{project.label ?? hostOf(project.link)}</span>
        </div>
      </a>
    </li>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-5 md:px-8">
      <SectionHead id="experience-title" title="Experience" aside="2023–2026" />
      <ol>
        {jobs.map((job) => (
          <li key={job.company}>
            <Rule />
            <div className="grid gap-6 py-10 md:grid-cols-12 md:gap-12">
              <div className="flex flex-col gap-4 md:col-span-4">
                <div>
                  <h3 className="font-hand text-2xl leading-tight font-semibold md:text-3xl">{job.company}</h3>
                  {(job.note || job.location) && <p className="mt-1 text-graphite">{job.note ?? job.location}</p>}
                </div>
                <ul className="flex flex-col gap-2.5">
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <p className="text-lg font-semibold">{role.title}</p>
                      <p className="text-sm text-graphite tabular-nums">{role.period}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5 md:col-span-8">
                <Points items={job.points} />
                {job.stack.length > 0 && <Tags items={job.stack} />}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-10 pt-10 md:grid-cols-12 md:gap-8">
        <div className="group sketch flex -rotate-1 flex-col gap-3 self-start p-6 md:col-span-5 md:p-8 [--sketch-fill:var(--color-sky)]">
          <GradCap className="wiggle size-12" />
          <h3 className="font-hand text-2xl font-semibold">Education</h3>
          <p className="text-xl font-semibold">{education.degree}</p>
          <p className="text-lg">{education.school}</p>
          <p className="text-graphite tabular-nums">{education.period}</p>
        </div>
        <div className="sketch flex flex-col gap-5 p-6 md:col-span-7 md:p-8 [--sketch-fill:var(--color-card)]">
          <h3 className="font-hand text-2xl font-semibold">Certifications</h3>
          <ul className="flex flex-col gap-3">
            {certifications.map((cert) => (
              <li key={cert} className="grid grid-cols-[1.75rem_1fr] items-start text-lg">
                <Tick className="mt-1 size-5 text-pen" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pt-28 pb-24 md:px-8 md:pt-40 md:pb-32">
      <div className="flex flex-col items-start gap-7">
        <div className="group flex items-end gap-4">
          <h2 id="contact-title" className="font-hand text-[clamp(3rem,9vw,5.5rem)] leading-none font-semibold tracking-[-0.02em]">
            Let&apos;s talk
          </h2>
          <PaperPlane className="float draw-on-view mb-2 size-12 -rotate-6 text-pen md:size-16" />
        </div>
        <p className="max-w-[40ch] text-xl leading-relaxed md:text-2xl">Got a project, a role, or a question?</p>
        <LinkedInButton large />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 text-lg">
          <span className="flex flex-wrap items-center gap-3">
            <a href={links.email} className="scribble-link font-semibold break-all">
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </span>
          <a href={links.github} target="_blank" rel="noreferrer" className="scribble-link font-semibold">
            GitHub @hamzadot8
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
      <Rule />
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-graphite">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a href="#top" className="flex items-center gap-2 font-semibold transition-colors duration-150 hover:text-pen">
          Back to top
          <Arrow className="size-4 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
