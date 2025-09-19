"use client";

import { useState, type SVGProps } from "react";
import Image from "next/image";

const performanceDates = [
  "Thu · Oct 23 · 7:30 PM",
  "Fri · Oct 24 · 7:30 PM",
  "Sat · Oct 25 · 7:30 PM",
  "Sun · Oct 26 · 3:00 PM",
  "Thu · Oct 30 · 7:30 PM",
  "Fri · Oct 31 · 7:30 PM",
  "Sat · Nov 1 · 7:30 PM",
  "Sun · Nov 2 · 3:00 PM",
];

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Venue", href: "#details" },
];

const footerNavigation = {
  social: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/STEPSTheatre",
      icon: (props: SVGProps<SVGSVGElement>) => (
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
      icon: (props: SVGProps<SVGSVGElement>) => (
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="bg-[var(--flq-light)] text-[var(--flq-deep-charcoal)]">
      <main className="relative isolate">
        <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 py-4 text-[var(--flq-charcoal)] shadow-sm backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
            <div className="flex items-center gap-3 px-1">
              <span className="type-meta text-[var(--flq-red)]">STEPS</span>
              <span className="type-caption hidden text-[var(--flq-deep-charcoal)] sm:inline">Theatre</span>
              <span className="hidden type-body-sm uppercase text-[var(--flq-deep-charcoal)] sm:inline">
                Flawed Choir
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="btn-primary px-4 py-2 sm:hidden"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
              >
                {isMenuOpen ? "Close" : "Menu"}
              </button>
              <nav className="hidden items-center gap-4 sm:flex">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    className="type-caption text-[var(--flq-deep-charcoal)] transition hover:text-[var(--flq-red)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-outline-brand"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                ))}
                <a className="btn-primary" href="#tickets">
                  Buy Tickets
                </a>
              </nav>
            </div>
          </div>
          {isMenuOpen ? (
            <nav
              id="mobile-navigation"
              className="sm:hidden"
              aria-label="Mobile navigation"
            >
              <div className="mx-auto mt-4 flex w-full max-w-6xl flex-col gap-2 rounded-2xl border border-[var(--flq-charcoal)]/10 bg-white/90 px-4 py-4 text-[var(--flq-deep-charcoal)] shadow-lg">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    className="type-body-sm rounded-xl px-2 py-2 transition hover:bg-[var(--flq-bone)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-outline-brand"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                ))}
                <a className="btn-primary" href="#tickets" onClick={closeMenu}>
                  Buy Tickets
                </a>
              </div>
            </nav>
          ) : null}
        </header>
        <section className="relative overflow-hidden flq-poster-bands pb-20 text-[var(--flq-deep-charcoal)] sm:pb-24 lg:pb-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[var(--flq-light)]/95 via-[var(--flq-light)]/75 to-[var(--flq-deep-charcoal)]/15"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-4 h-[360px] blur-2xl [background:radial-gradient(circle_at_center,_rgba(255,255,255,0.58),_rgba(255,255,255,0.2),_rgba(255,255,255,0))]"
          />

          <div className="relative z-20 mx-auto flex max-w-6xl flex-col gap-12 px-6 pt-10 pb-4 sm:pt-14 sm:pb-6 lg:pt-18 lg:pb-8">
            <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="relative flex flex-col gap-6 text-left animate-hero-fade">
                <div className="absolute -left-8 top-0 hidden h-full w-px bg-gradient-to-b from-[var(--flq-red)]/40 via-[var(--flq-deep-charcoal)]/20 to-transparent lg:block" />
                <div className="relative space-y-4 rounded-[32px] bg-white/28 p-7 shadow-lg backdrop-blur">
                  <p className="type-caption text-[var(--flq-deep-charcoal)]">STEPS Theatre presents</p>
                  <h1 className="type-hero text-[var(--flq-deep-charcoal)]">Flawed Choir</h1>
                  <p className="type-lead text-[var(--flq-deep-charcoal)]">
                    On Halloween night, four émigré actors cram into a Brooklyn radio studio to record a memorial for the
                    Maestro who made them. Minutes before ON AIR, grief, rivalry, and dark comedy collide as you sit inside
                    the studio.
                  </p>
                  <p className="type-body-sm text-[var(--flq-deep-charcoal)]">
                    English-language premiere · Oct 23–Nov 2 · The Chain Theatre, NYC · Immersive radio-studio staging
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href="#tickets"
                    className="btn-primary btn-primary-lg"
                  >
                    Buy Tickets
                  </a>
                  <a
                    href="#tickets"
                    className="btn-light btn-primary-lg tracking-[0.12em]"
                  >
                    View Dates &amp; Venue
                  </a>
                </div>
              </div>
              <div className="relative flex items-end justify-center lg:justify-end">
                <div className="relative w-full max-w-2xl">
                  <div className="absolute -inset-6 rounded-[36px] bg-[var(--flq-deep-charcoal)]/10 blur-3xl" aria-hidden="true" />
                  <Image
                    alt="Flawed Choir masks collage"
                    src="/images/flawed-choir/masks.png"
                    width={1280}
                    height={1660}
                    className="pointer-events-none relative z-10 w-full max-w-xl -translate-y-4 animate-mask-drift-mobile sm:animate-mask-drift drop-shadow-2xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

        </section>

        <section id="story" className="section-divider mx-auto max-w-4xl px-6 py-16 sm:py-20">
          <div className="space-y-6">
            <h2 className="type-heading text-[var(--flq-deep-charcoal)]">Short Synopsis</h2>
            <p className="type-body text-[var(--flq-deep-charcoal)]">
              When the memorial broadcast starts slipping off script, the performers juggle ad copy, private confessions,
              and the masks they wear for the public. Inspired by Brighton Beach&apos;s immigrant enclaves, <i>Flawed Choir</i>
              asks how artists protect a legacy when the past refuses to let go.
            </p>
          </div>

          <ul className="mt-12 space-y-5 rounded-3xl border border-[var(--flq-charcoal)]/12 bg-white/90 p-8 shadow-sm">
            <li className="type-body text-[var(--flq-deep-charcoal)]">
              <strong>Broadcast, built live:</strong> commercial spots, tributes, and cues stack up in real time.
            </li>
            <li className="type-body text-[var(--flq-deep-charcoal)]">
              <strong>You&apos;re in the room:</strong> the audience sits inches from the console—no fourth wall.
            </li>
            <li className="type-body text-[var(--flq-deep-charcoal)]">
              <strong>An immigrant ensemble:</strong> identity, mentorship, and artistic integrity under pressure.
            </li>
          </ul>

          <div id="details" className="mt-12 rounded-3xl border border-[var(--flq-charcoal)]/12 bg-white/90 p-8 shadow-sm">
            <h3 className="type-heading text-[var(--flq-deep-charcoal)] uppercase">
              Essential Details
            </h3>
            <div className="mt-6 space-y-3">
              <p className="type-body text-[var(--flq-deep-charcoal)]">
                Written &amp; directed by Slava Stepnov · Language: English with multilingual moments.
              </p>
              <p className="type-body text-[var(--flq-deep-charcoal)]">
                Run: Oct 23–Nov 2 (8 performances only).
              </p>
              <p className="type-body text-[var(--flq-deep-charcoal)]">
                Venue: The Chain Theatre, NYC.
              </p>
              <p className="type-body text-[var(--flq-deep-charcoal)]">
                Doors open 30 minutes before curtain; accessible seating available.
              </p>
            </div>
          </div>
        </section>

        <section id="tickets" className="bg-[var(--flq-deep-charcoal)] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div className="flex flex-col gap-6">
                <h2 className="type-heading text-white">Reserve Your Seats</h2>
                <div className="space-y-4">
                  <p className="type-caption text-white/70 uppercase tracking-[0.2em]">How to book</p>
                  <ol className="space-y-2 text-white/85">
                    <li className="type-body">Choose your performance date.</li>
                    <li className="type-body">Select quantity for your party.</li>
                    <li className="type-body">Check out securely via PayPal.</li>
                  </ol>
                  <p className="type-body-sm text-white/80">
                    A confirmation email from STEPS Theatre follows with seat and arrival details.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl bg-white/12 p-5">
                    <p className="type-caption text-white/70">Venue</p>
                    <p className="type-body mt-2 font-medium text-white">
                      The Chain Theatre · 312 West 36th Street · 4th Floor · NYC
                    </p>
                  </div>
                </div>
                <p className="type-body text-white/80">
                  Eight performances only. Halloween weekend goes first—don&apos;t wait. Questions? Email stepstheater@gmail.com.
                </p>
              </div>
              <div className="rounded-3xl bg-white/15 p-6 shadow-lg backdrop-blur-sm">
                <form
                  action="https://www.paypal.com/donate"
                  method="post"
                  target="_blank"
                  className="flex flex-col gap-5"
                >
                  <input type="hidden" name="cmd" value="_donations" />
                  <input type="hidden" name="business" value="payments@stepstheatre.com" />
                  <input type="hidden" name="item_name" value="Flawed Choir Tickets" />
                  <input type="hidden" name="currency_code" value="USD" />
                  <input type="hidden" name="no_recurring" value="0" />
                  <input type="hidden" name="return" value="https://stepstheatre.com/" />

                  <input type="hidden" name="on0" value="Performance Date" />
                  <label htmlFor="performance" className="type-body-sm font-medium text-white/80">
                    Choose performance
                  </label>
                  <select
                    id="performance"
                    name="os0"
                    defaultValue=""
                    className="type-body-sm form-control form-control--dark"
                    aria-describedby="ticket-help"
                    required
                  >
                    <option value="" disabled>
                      Select a date
                    </option>
                    {performanceDates.map((date) => (
                      <option key={date} value={date} className="text-black">
                        {date}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="ticket-amount" className="type-body-sm font-medium text-white/80">
                    Order subtotal (USD)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    id="ticket-amount"
                    min="1"
                    step="1"
                    className="type-body form-control form-control--light"
                    aria-describedby="ticket-help"
                    placeholder="Subtotal"
                    required
                  />

                  <button type="submit" className="btn-light mt-2">
                    Checkout with PayPal
                  </button>
                  <p id="ticket-help" className="type-body-sm text-white/60" aria-live="polite">
                    Need assistance? Email stepstheater@gmail.com.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <footer className="border-t border-[var(--flq-charcoal)]/15 bg-white/95 py-8">
          <div className="type-body-sm mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-[var(--flq-charcoal)] sm:flex-row sm:justify-between">
            <div className="flex items-center gap-4">
              {footerNavigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[var(--flq-charcoal)] transition hover:text-[var(--flq-red)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-outline-brand"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                </a>
              ))}
            </div>
            <p className="type-caption text-[var(--flq-charcoal)]">{`\u00A9 ${currentYear} STEPS Theatre. All rights reserved.`}</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
