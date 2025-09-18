"use client";

import Image from "next/image";

const productionFacts = [
  {
    label: "Limited Run",
    value: "October 23 – November 2, 2025",
  },
  {
    label: "Venue",
    value: "The Chain Theatre · 312 West 36th Street · 4th Floor · NYC",
  },
  {
    label: "Created By",
    value: "Written & directed by Slava Stepnov",
  },
  {
    label: "Experience",
    value: "Immersive staging inside a live radio studio",
  },
  {
    label: "Language",
    value: "English with multilingual textures",
  },
];

const highlights = [
  {
    title: "Darkly comic storytelling",
    description:
      "Humor collides with heartbreak as four émigré actors record radio spots while mourning their Maestro.",
  },
  {
    title: "Immersive atmosphere",
    description:
      "Minimalist design, live sound, and masked imagery pull you into the eerie Halloween broadcast booth.",
  },
  {
    title: "A choir of immigrant voices",
    description:
      "Themes of belonging, artistic integrity, and cultural identity resonate with anyone reinventing themselves in New York.",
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
      <main className="relative isolate overflow-hidden">
        <section className="relative overflow-hidden flq-poster-bands pb-64 text-[var(--flq-deep-charcoal)] sm:pb-72 lg:pb-80">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[var(--flq-light)]/95 via-[var(--flq-light)]/80 to-transparent"
          />

          <div className="relative z-20 mx-auto flex max-w-4xl flex-col gap-10 px-6 py-20 sm:py-24">
            <div className="max-w-xl rounded-2xl bg-white/90 p-8 shadow-lg backdrop-blur">
              <p className="text-xs uppercase tracking-[0.5em] text-[var(--flq-charcoal)]">
                Steps Theatre presents
              </p>
              <h1 className="mt-4 text-5xl font-semibold uppercase tracking-[0.3em] text-[var(--flq-deep-charcoal)] sm:text-6xl">
                Flawed Choir
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--flq-deep-charcoal)] sm:text-lg">
                Step inside a Brooklyn radio studio on Halloween night where four expatriate actors face the loss of their
                Maestro, record commercials in real time, and fight to reclaim their artistic voices.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--flq-deep-charcoal)] sm:text-lg">
                This darkly comic new work from writer-director Slava Stepnov blends sharp wit, haunting imagery, and
                multilingual textures into an unforgettable theatrical broadcast.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href="#tickets"
                  className="inline-flex items-center justify-center rounded-md bg-[var(--flq-red)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--flq-deep-charcoal)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flq-deep-charcoal)]"
                >
                  Buy Tickets
                </a>
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--flq-charcoal)]">
                  Oct 23 – Nov 2 · The Chain Theatre
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="pointer-events-none">
            <Image
              alt=""
              src="/images/flawed-choir/masks.png"
              width={1280}
              height={1660}
              className="pointer-events-none absolute left-1/2 top-[260px] w-[135%] max-w-[900px] -translate-x-1/2 sm:top-[240px] sm:w-[120%] md:w-[110%] lg:top-[220px]"
              priority
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-[var(--flq-deep-charcoal)]/95 py-3 text-center text-xs uppercase tracking-[0.3em] text-white">
            Performances at The Chain Theatre · 312 West 36th Street · 4th Floor · NYC 10018
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold uppercase tracking-[0.24em] text-[var(--flq-deep-charcoal)] sm:text-4xl">
              A Radio Studio on the Brink
            </h2>
            <p className="text-base leading-relaxed text-[var(--flq-deep-charcoal)] sm:text-lg">
              <i>Flawed Choir</i> places audiences inches from a broadcast console where grief, ambition, and nostalgia collide.
              Guided by an unseen director over the loudspeaker, Adelaide, Roosevelt, Irakli, and Zula teeter between raw
              confession and carefully crafted performance.
            </p>
            <p className="text-base leading-relaxed text-[var(--flq-deep-charcoal)] sm:text-lg">
              Inspired by the immigrant enclaves of Brighton Beach, the play asks what it takes to keep creating when the
              past refuses to let go. The result is a tense, darkly funny meditation on belonging and the redemptive power of
              art.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="rounded-3xl border border-[var(--flq-charcoal)]/15 bg-white/80 p-6 shadow-sm backdrop-blur"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--flq-deep-charcoal)]">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm text-[var(--flq-charcoal)]">{highlight.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[var(--flq-charcoal)]/15 bg-white/80 p-8 shadow-sm backdrop-blur">
            <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-[var(--flq-deep-charcoal)]">
              Essential Details
            </h3>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {productionFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-[var(--flq-charcoal)]">{fact.label}</dt>
                  <dd className="mt-1 text-base text-[var(--flq-deep-charcoal)]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="tickets" className="bg-[var(--flq-deep-charcoal)] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-6 text-center sm:text-left">
            <h2 className="text-3xl font-semibold uppercase tracking-[0.24em] sm:text-4xl">Reserve Your Seats</h2>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Tickets are limited for this two-week engagement. Secure the best seats now and be among the first to witness
              STEPS Theatre’s bold new premiere.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-5 text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">Performance Run</p>
                <p className="mt-2 text-base font-medium text-white">October 23 – November 2, 2025</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 text-left">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">Venue</p>
                <p className="mt-2 text-base font-medium text-white">
                  The Chain Theatre · 312 West 36th Street · 4th Floor · NYC
                </p>
              </div>
            </div>
            <a
              href="https://tickets.stepstheatre.com/flawed-choir"
              className="mt-10 inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--flq-deep-charcoal)] transition hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Buy Tickets
            </a>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60">
              Doors open 30 minutes before curtain · Accessible seating available · Contact stepstheater@gmail.com with
              questions.
            </p>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto max-w-3xl px-6">
            <Image
              alt="Official poster for Flawed Choir"
              src="/images/flawed-choir/poster.png"
              width={768}
              height={1187}
              className="w-full rounded-3xl shadow-xl"
            />
          </div>
        </section>

        <footer className="border-t border-[var(--flq-charcoal)]/15 bg-white/95 py-8">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-sm text-[var(--flq-charcoal)] sm:flex-row sm:justify-between">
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
