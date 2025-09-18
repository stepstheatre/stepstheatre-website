"use client";

import Image from "next/image";

import { CheckCircleIcon } from "@heroicons/react/20/solid";

const benefits = [
  "Secure a venue to stage the production",
  "Craft immersive music and sound design",
  "Design a captivating set",
  "Create costumes",
  "Support talented actors",
  "Develop multimedia content",
];

const productionFacts = [
  {
    label: "Language",
    value: "English with multilingual elements",
  },
  {
    label: "Cast",
    value: "4 principal actors",
  },
  {
    label: "Run Time",
    value: "Approximately 90–120 minutes",
  },
  {
    label: "Rehearsals",
    value: "June–July & early September, three evenings per week",
  },
  {
    label: "Technical Needs",
    value: "Sound system for voiceover, intimate atmospheric lighting",
  },
];

const characters = [
  {
    name: "Adelaide",
    description:
      "A once-renowned movie star grappling with a fading career, sacrifices for her family, and the weight of past glory.",
  },
  {
    name: "Roosevelt",
    description:
      "An aging puppeteer whose comedic bravado conceals loneliness, cultural displacement, and financial strain.",
  },
  {
    name: "Irakli",
    description:
      "A passionate playwright torn between artistic ideals and ambition, shaped by Maestro’s unconventional methods.",
  },
  {
    name: "Zula",
    description:
      "A vibrant young actor seeking meaning and authenticity amid a superficial industry.",
  },
  {
    name: "Voice (Loudspeaker)",
    description:
      "An unseen radio director whose sharp wit and impatience drive the chaotic recording sessions.",
  },
];

const footerNavigation = {
  social: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/STEPSTheatre",
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@stepstheater1997",
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ],
};

export default function Home() {
  return (
    <div className="bg-[var(--flq-light)] text-[var(--flq-deep-charcoal)]">
      <main className="relative isolate">
        <section className="relative min-h-[900px] overflow-hidden flq-poster-bands pb-64 text-[var(--flq-deep-charcoal)] sm:min-h-[960px] sm:pb-72 lg:min-h-[1100px] lg:pb-80">
          <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-16 sm:py-20 lg:py-28">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs uppercase tracking-[0.45em] text-[var(--flq-deep-charcoal)]">
                Steps Theatre
              </span>
              <span
                aria-hidden="true"
                className="hidden h-10 w-px bg-[var(--flq-deep-charcoal)]/40 sm:block"
              />
              <span className="text-xs uppercase tracking-[0.35em] text-[var(--flq-deep-charcoal)]">
                October 23 – November 2, 2025
              </span>
            </div>

            <div className="relative z-10 flex max-w-xl flex-col gap-6">
              <p className="text-sm uppercase tracking-[0.4em] text-[var(--flq-red)]">
                Slava Stepnov
              </p>
              <span
                aria-hidden="true"
                className="h-[3px] w-16 bg-[var(--flq-deep-charcoal)]"
              />
              <h1 className="text-5xl font-semibold uppercase tracking-[0.28em] text-[var(--flq-deep-charcoal)] sm:text-6xl">
                Flawed Choir
              </h1>
              <p className="text-base text-[var(--flq-deep-charcoal)] sm:text-lg">
                A haunting new production about immigrant artists balancing
                identity, grief, and artistic truth inside a Brooklyn radio studio.
              </p>
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none">
            <Image
              alt=""
              src="/images/flawed-choir/masks.png"
              width={1280}
              height={1660}
              className="pointer-events-none absolute inset-x-1/2 top-[140px] w-[140%] max-w-[900px] -translate-x-1/2 sm:top-[120px] sm:w-[120%] md:w-[110%] lg:top-[110px]"
              priority
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-[var(--flq-deep-charcoal)] py-3 text-center text-xs uppercase tracking-[0.3em] text-white">
            The Chain Theatre · 312 West 36th Street · 4th Floor · NYC 10018
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6 text-base text-[var(--flq-deep-charcoal)]">
              <p>
                <b>For over two decades</b>, STEPS Theatre has united actors,
                directors, and playwrights from around the globe to create
                <i> groundbreaking multilingual performances</i>.
              </p>
              <p>
                By merging classic literature, contemporary works, and diverse
                artistic traditions, we aim to <b>inspire and engage audiences</b>
                across New York City and beyond.
              </p>
              <p>
                Multicultural theatre is not unusual in New York, but
                <b> STEPS immediately and confidently</b> claimed its place as a
                trailblazer in the city’s vibrant cultural landscape. Our guiding
                credo is the <i>ineluctability of coexistence</i>—the belief that
                theatre can speak a universal language.
              </p>
            </div>
            <div className="space-y-6 text-base text-[var(--flq-deep-charcoal)]">
              <h2 className="text-2xl font-semibold uppercase tracking-[0.2em]">
                Production Overview
              </h2>
              <p>
                <i>Flawed Choir</i> is an original play from writer-director Slava
                Stepnov. Set in a liminal Brooklyn radio studio on Halloween, it
                follows four émigré actors as they confront the loss of their
                Maestro, recording commercials instead of performing on stage.
              </p>
              <p>
                The production meditates on displacement, nostalgia, and the
                pursuit of artistic authenticity. Reality blurs with performance,
                revealing how grief, ambition, and identity collide for creators in
                exile.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-8 rounded-3xl border border-[var(--flq-charcoal)]/15 bg-white/70 p-8 backdrop-blur">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em]">
              Production at a Glance
            </h3>
            <dl className="grid gap-6 md:grid-cols-2">
              {productionFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-[var(--flq-charcoal)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-base text-[var(--flq-deep-charcoal)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-white/80 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="space-y-10">
              <div className="space-y-4 text-center">
                <h2 className="text-3xl font-semibold uppercase tracking-[0.24em] text-[var(--flq-deep-charcoal)]">
                  Character Breakdown
                </h2>
                <p className="mx-auto max-w-3xl text-sm uppercase tracking-[0.2em] text-[var(--flq-charcoal)]">
                  Each role demands emotional nuance, comedic precision, and a
                  deep connection to the immigrant experience.
                </p>
              </div>
              <div className="grid gap-10 md:grid-cols-2">
                {characters.map((character) => (
                  <article
                    key={character.name}
                    className="rounded-2xl border border-[var(--flq-charcoal)]/15 bg-[var(--flq-bone)] p-6 shadow-sm"
                  >
                    <h3 className="text-lg font-semibold uppercase tracking-[0.2em]">
                      {character.name}
                    </h3>
                    <p className="mt-3 text-sm text-[var(--flq-deep-charcoal)]">
                      {character.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr,1.2fr] lg:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold uppercase tracking-[0.24em] text-[var(--flq-deep-charcoal)]">
                Audition Notice
              </h2>
              <p className="text-base text-[var(--flq-deep-charcoal)]">
                We invite actors to explore the humor, vulnerability, and
                resilience at the heart of <i>Flawed Choir</i>. Auditions feature
                contrasting monologues and may include cold readings from the
                script.
              </p>
              <ul className="space-y-3 text-sm uppercase tracking-[0.2em] text-[var(--flq-charcoal)]">
                <li>Saturday, April 19, 2025 · 5:30–7:30 PM</li>
                <li>Spaces @ 520 · 520 8th Avenue · 3rd Floor · New York, NY</li>
              </ul>
              <p className="text-sm text-[var(--flq-charcoal)]">
                Please prepare two contrasting monologues (up to two minutes
                each). Be ready for sides and collaborative exploration in the
                room.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--flq-charcoal)]/15 bg-white/80 p-8 shadow-sm">
              <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-[var(--flq-deep-charcoal)]">
                Themes We Explore
              </h3>
              <p className="mt-3 text-base text-[var(--flq-deep-charcoal)]">
                In a Halloween broadcast booth, Adelaide, Roosevelt, Irakli, and
                Zula reckon with their Maestro’s absence while a disembodied
                director pushes them to perform. Their fractured choir reveals the
                immigrant experience—the ache of nostalgia, the humor of
                misunderstanding, and the relentless pull of artistic integrity.
              </p>
              <p className="mt-4 text-base text-[var(--flq-deep-charcoal)]">
                The evening culminates in a silent, mimed choral performance—a
                collective breath that hints at healing while embracing the
                unresolved.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white/90 py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-12 rounded-3xl border border-[var(--flq-charcoal)]/15 bg-white p-8 shadow-sm lg:grid-cols-[1fr,1fr] lg:gap-16">
              <div className="order-2 flex flex-col justify-between lg:order-1">
                <div>
                  <h2 className="text-3xl font-semibold uppercase tracking-[0.24em] text-[var(--flq-deep-charcoal)]">
                    Why We Need Your Help
                  </h2>
                  <p className="mt-6 text-base text-[var(--flq-deep-charcoal)]">
                    Creating ambitious, multilingual theatre requires sustained
                    resources. Your contribution empowers STEPS Theatre to bring
                    <i> Flawed Choir</i> to the stage with the care and artistry it
                    deserves.
                  </p>
                </div>
                <ul
                  role="list"
                  className="mt-10 grid grid-cols-1 gap-x-8 gap-y-4 text-base text-[var(--flq-deep-charcoal)] sm:grid-cols-2"
                >
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-x-3">
                      <CheckCircleIcon
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 flex-none text-[var(--flq-red)]"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 rounded-2xl border border-[var(--flq-charcoal)]/20 bg-[var(--flq-bone)] p-6 shadow-inner lg:order-2">
                <form
                  action="https://www.paypal.com/donate"
                  method="post"
                  target="_blank"
                  className="flex h-full flex-col gap-4"
                >
                  <input type="hidden" name="cmd" value="_donations" />
                  <input
                    type="hidden"
                    name="business"
                    value="payments@stepstheatre.com"
                  />
                  <input
                    type="hidden"
                    name="item_name"
                    value="Support STEPS Theatre"
                  />
                  <input type="hidden" name="currency_code" value="USD" />
                  <input type="hidden" name="no_recurring" value="0" />
                  <input
                    type="hidden"
                    name="return"
                    value="https://stepstheatre.com/"
                  />

                  <h3 className="text-xl font-semibold uppercase tracking-[0.2em] text-[var(--flq-deep-charcoal)]">
                    Support STEPS Theatre
                  </h3>
                  <p className="text-sm text-[var(--flq-charcoal)]">
                    Every donation—large or small—helps us champion immigrant
                    voices and bold new writing.
                  </p>

                  <label
                    htmlFor="amount"
                    className="mt-4 text-xs uppercase tracking-[0.2em] text-[var(--flq-charcoal)]"
                  >
                    Donation Amount (USD)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    id="amount"
                    step="1"
                    min="1"
                    className="rounded-md border border-[var(--flq-charcoal)]/20 bg-white px-4 py-2 text-base text-[var(--flq-deep-charcoal)] focus:border-[var(--flq-red)] focus:outline-none focus:ring-2 focus:ring-[var(--flq-red)]/40"
                    placeholder="Enter amount"
                    required
                  />

                  <button
                    type="submit"
                    className="mt-6 inline-flex items-center justify-center rounded-md bg-[var(--flq-red)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--flq-deep-charcoal)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flq-deep-charcoal)]"
                  >
                    Donate with PayPal
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-[var(--flq-charcoal)]/15 bg-white/90 py-8">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-sm text-[var(--flq-charcoal)] sm:flex-row sm:justify-between">
            <div className="flex items-center gap-4">
              {footerNavigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[var(--flq-charcoal)] transition hover:text-[var(--flq-red)]"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                </a>
              ))}
            </div>
            <p>&copy; 2025 STEPS Theatre. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
