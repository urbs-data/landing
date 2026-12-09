import {
  ArrowRight,
  ArrowUpRight,
  BookCheck,
  Check,
  ClipboardList,
  Code,
  EyeOff,
  Hourglass,
  LayoutDashboard,
  type LucideIcon,
  Mail,
  MessagesSquare,
  Quote,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import * as motion from "motion/react-client";
import { Button } from "#/components/ui/button";
import { revealOnView } from "#/features/landing/components/animation";
import {
  SectionDescription,
  SectionHeading,
  SectionTitle,
} from "#/features/landing/components/section-heading";
import { SectionKicker } from "#/features/landing/components/section-kicker";
import { getLandingAnchors } from "#/features/landing/lib/anchors";
import { buildContactEmailHref } from "#/features/landing/lib/contact-email";
import { toAppLocale } from "#/i18n";
import { m } from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";
import { getMetisDemoVideo, METIS_TRIAL_DAYS, METIS_URL } from "../lib/metis";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

function TryMetisButton({ variant }: { variant?: "outline" }) {
  return (
    <Button
      render={<a href={METIS_URL} target="_blank" rel="noreferrer" />}
      nativeButton={false}
      size="lg"
      variant={variant}
      className="group w-full sm:w-auto"
    >
      {m.metis_cta_try()}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Button>
  );
}

function MetisHero() {
  const { hrefs } = getLandingAnchors();
  const video = getMetisDemoVideo(toAppLocale(getLocale()));

  return (
    <section className="border-b border-border pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        <SectionKicker className="animate-in fade-in fill-mode-backwards animation-duration-360 ease-out-strong motion-safe:slide-in-from-bottom-[12px]">
          {m.metis_kicker()}
        </SectionKicker>

        <h1 className="mt-5 max-w-4xl text-balance font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl animate-in fade-in fill-mode-backwards animation-duration-420 delay-40 ease-out-strong motion-safe:slide-in-from-bottom-[18px]">
          {m.metis_hero_title_prefix()}{" "}
          <span className="text-primary dark:brightness-175">
            {m.metis_hero_title_highlight()}
          </span>
          .
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-relaxed animate-in fade-in fill-mode-backwards animation-duration-420 delay-80 ease-out-strong motion-safe:slide-in-from-bottom-[18px]">
          {m.metis_hero_description()}
        </p>

        <div className="mt-8 flex w-full max-w-68 flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center animate-in fade-in fill-mode-backwards animation-duration-420 delay-120 ease-out-strong motion-safe:slide-in-from-bottom-[18px]">
          <TryMetisButton />
          <Button
            render={<a href={hrefs.contact} />}
            nativeButton={false}
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            {m.metis_cta_demo()}
          </Button>
        </div>

        <p className="mt-5 font-mono text-xs text-muted-foreground animate-in fade-in fill-mode-backwards animation-duration-420 delay-120 ease-out-strong">
          {m.metis_hero_trust({ days: METIS_TRIAL_DAYS })}
        </p>

        <motion.div
          {...revealOnView({ offset: 24, duration: 0.45, delay: 0.1 })}
          className="mt-14 w-full max-w-5xl border border-border bg-card p-1.5 shadow-sm sm:mt-16 sm:p-2"
        >
          {/* biome-ignore lint/a11y/useMediaCaption: The demo has no speech, only instrumental music; its text is on screen. */}
          <video
            aria-label={m.metis_demo_label()}
            className="block aspect-video h-auto w-full bg-muted"
            controls
            playsInline
            preload="none"
            poster={video.poster}
            src={video.src}
            width={video.width}
            height={video.height}
          />
        </motion.div>
      </div>
    </section>
  );
}

function getProblems(): Feature[] {
  return [
    {
      icon: EyeOff,
      title: m.metis_problem_1_title(),
      description: m.metis_problem_1_description(),
    },
    {
      icon: Hourglass,
      title: m.metis_problem_2_title(),
      description: m.metis_problem_2_description(),
    },
    {
      icon: ClipboardList,
      title: m.metis_problem_3_title(),
      description: m.metis_problem_3_description(),
    },
  ];
}

function MetisProblem() {
  return (
    <section className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading className="max-w-3xl">
          <SectionKicker>{m.metis_problem_kicker()}</SectionKicker>
          <SectionTitle>{m.metis_problem_title()}</SectionTitle>
          <SectionDescription className="max-w-2xl">
            {m.metis_problem_description()}
          </SectionDescription>
        </SectionHeading>

        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {getProblems().map((problem, index) => (
            <article
              key={problem.title}
              className="group bg-card p-7 transition-colors duration-150 ease-out-strong hover:bg-accent/40"
            >
              <motion.div
                {...revealOnView({
                  offset: 12,
                  duration: 0.3,
                  delay: index * 0.05,
                })}
                className="flex flex-col md:min-h-44"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-8 items-center justify-center border border-border bg-accent text-primary transition-colors duration-150 ease-out-strong group-hover:bg-primary group-hover:text-primary-foreground">
                    <problem.icon className="size-4 dark:brightness-175" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{problem.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {problem.description}
                </p>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function getSteps() {
  return [
    {
      layer: m.metis_step_1_layer(),
      title: m.metis_step_1_title(),
      description: m.metis_step_1_description(),
    },
    {
      layer: m.metis_step_2_layer(),
      title: m.metis_step_2_title(),
      description: m.metis_step_2_description(),
      highlight: true,
    },
    {
      layer: m.metis_step_3_layer(),
      title: m.metis_step_3_title(),
      description: m.metis_step_3_description(),
    },
  ];
}

function MetisHowItWorks() {
  return (
    <section className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading className="max-w-3xl">
          <SectionKicker>{m.metis_how_kicker()}</SectionKicker>
          <SectionTitle>{m.metis_how_title()}</SectionTitle>
          <SectionDescription className="max-w-2xl">
            {m.metis_how_description()}
          </SectionDescription>
        </SectionHeading>

        <ol className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {getSteps().map((step, index) => (
            <li
              key={step.layer}
              className={
                step.highlight
                  ? "bg-accent/60 p-7 dark:bg-accent/40"
                  : "bg-card p-7"
              }
            >
              <motion.div
                {...revealOnView({
                  offset: 12,
                  duration: 0.3,
                  delay: index * 0.06,
                })}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-primary dark:brightness-175">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={
                      step.highlight
                        ? "border border-primary/30 bg-primary px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary-foreground"
                        : "border border-border bg-background px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                    }
                  >
                    {step.layer}
                  </span>
                  {index < 2 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-auto hidden size-4 text-muted-foreground md:block"
                    />
                  ) : null}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MetisSemantics() {
  const points = [
    m.metis_semantics_point_1(),
    m.metis_semantics_point_2(),
    m.metis_semantics_point_3(),
  ];

  return (
    <section className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <SectionHeading>
          <SectionKicker>{m.metis_semantics_kicker()}</SectionKicker>
          <SectionTitle>{m.metis_semantics_title()}</SectionTitle>
          <SectionDescription>
            {m.metis_semantics_description()}
          </SectionDescription>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm text-foreground/85"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-success/15 text-success dark:brightness-175">
                  <Check className="size-3.5" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </SectionHeading>

        <motion.figure
          {...revealOnView({ offset: 16, duration: 0.36, delay: 0.08 })}
          className="border border-border bg-card p-7 sm:p-9"
        >
          <span className="flex size-8 items-center justify-center border border-border bg-accent text-primary">
            <Quote className="size-4 dark:brightness-175" />
          </span>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {m.metis_semantics_quote_title()}
          </p>
          <blockquote className="mt-3 text-balance font-heading text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {m.metis_semantics_quote()}
          </blockquote>
          <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
            {m.metis_semantics_quote_source()}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

function getCapabilities(): Feature[] {
  return [
    {
      icon: MessagesSquare,
      title: m.metis_capability_chat_title(),
      description: m.metis_capability_chat_description(),
    },
    {
      icon: BookCheck,
      title: m.metis_capability_catalog_title(),
      description: m.metis_capability_catalog_description(),
    },
    {
      icon: LayoutDashboard,
      title: m.metis_capability_dashboards_title(),
      description: m.metis_capability_dashboards_description(),
    },
    {
      icon: Code,
      title: m.metis_capability_sql_title(),
      description: m.metis_capability_sql_description(),
    },
    {
      icon: UsersRound,
      title: m.metis_capability_teams_title(),
      description: m.metis_capability_teams_description(),
    },
    {
      icon: ShieldCheck,
      title: m.metis_capability_governance_title(),
      description: m.metis_capability_governance_description(),
    },
  ];
}

function MetisCapabilities() {
  return (
    <section className="border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading className="max-w-3xl">
          <SectionKicker>{m.metis_capabilities_kicker()}</SectionKicker>
          <SectionTitle>{m.metis_capabilities_title()}</SectionTitle>
          <SectionDescription className="max-w-2xl">
            {m.metis_capabilities_description()}
          </SectionDescription>
        </SectionHeading>

        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {getCapabilities().map((capability, index) => (
            <article
              key={capability.title}
              className="group bg-card p-6 transition-colors duration-150 ease-out-strong hover:bg-accent/40"
            >
              <motion.div
                {...revealOnView({
                  offset: 12,
                  duration: 0.3,
                  delay: (index % 3) * 0.05,
                })}
              >
                <span className="flex size-8 items-center justify-center border border-border bg-accent text-primary transition-colors duration-150 ease-out-strong group-hover:bg-primary group-hover:text-primary-foreground">
                  <capability.icon className="size-4 dark:brightness-175" />
                </span>
                <h3 className="mt-5 font-semibold">{capability.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetisClosing() {
  const contactHref = buildContactEmailHref({
    subject: m.metis_email_subject(),
    body: m.metis_email_body(),
  });

  return (
    <section className="border-b border-border py-20 sm:py-28">
      <motion.div
        {...revealOnView({ offset: 16, duration: 0.36, margin: "-80px" })}
        className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
      >
        <SectionKicker>{m.metis_closing_kicker()}</SectionKicker>
        <h2 className="mt-3 text-balance font-heading text-3xl font-semibold tracking-tight sm:text-4xl xl:text-5xl">
          {m.metis_closing_title()}
        </h2>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          {m.metis_closing_description()}
        </p>
        <div className="mt-8 flex w-full max-w-68 flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
          <TryMetisButton />
          <Button
            render={<a href={contactHref} />}
            nativeButton={false}
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            <Mail className="size-4" />
            {m.metis_closing_contact()}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

export function MetisPage() {
  return (
    <main>
      <MetisHero />
      <MetisProblem />
      <MetisHowItWorks />
      <MetisSemantics />
      <MetisCapabilities />
      <MetisClosing />
    </main>
  );
}
