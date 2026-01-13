"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!isMounted) return;
        if (error) {
          console.error("Error checking session:", error);
          setIsLoggedIn(false);
          return;
        }
        setIsLoggedIn(!!data.session);
      } catch (err) {
        console.error("Unexpected auth error:", err);
        if (isMounted) setIsLoggedIn(false);
      }
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      setIsLoggedIn(!!session);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {/* Top navigation */}
      <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 text-xs font-semibold tracking-tight">
              PB
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                Personal Brand Studio
              </span>
              <span className="text-xs text-slate-400">
                Coaching with Om Prabhu
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#process" className="transition hover:text-white">
              Process
            </a>
            <a href="#testimonials" className="transition hover:text-white">
              Clients
            </a>
          </nav>

          {/* Auth-aware header button */}
          <div className="hidden items-center gap-3 md:flex">
            {isLoggedIn === null && (
              <span className="text-[11px] text-slate-400">Checking status…</span>
            )}
            {isLoggedIn === false && (
              <a
                href="/login"
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-tight text-slate-950 shadow-sm transition hover:bg-slate-100"
              >
                Student Login
              </a>
            )}
            {isLoggedIn === true && (
              <a
                href="/dashboard"
                className="rounded-full border border-emerald-400/60 bg-emerald-500/10 px-4 py-2 text-xs font-semibold tracking-tight text-emerald-200 shadow-sm transition hover:bg-emerald-500/20"
              >
                Go to Dashboard
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Hero section */}
        <section className="grid items-center gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-rose-100">
              Personal Branding Coaching
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Turn your expertise into a{" "}
              <span className="bg-gradient-to-r from-rose-400 via-orange-300 to-yellow-300 bg-clip-text text-transparent">
                magnetic personal brand
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
              I help founders, coaches, and ambitious professionals clarify their
              story, sharpen their positioning, and show up online with
              confidence—so the right opportunities start coming to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#apply"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold tracking-tight text-slate-950 shadow-lg shadow-rose-500/20 transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Book a clarity call
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-slate-100 transition hover:border-white/40 hover:bg-white/5"
              >
                View coaching programs
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-300" />
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-100">
                    1:1 high-touch coaching
                  </span>
                  <span>Tailored to your goals, industry, and voice.</span>
                </div>
              </div>
              <div className="flex flex-col border-l border-white/10 pl-6">
                <span className="font-semibold text-slate-100">
                  90 days to a clearer brand
                </span>
                <span>Positioning, content, and visibility strategy.</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_top,_rgba(248,113,113,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(251,191,36,0.14),_transparent_55%)]" />
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.9)] backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-400">
                Your brand on one page
              </p>
              <h2 className="mt-4 text-lg font-semibold tracking-tight text-slate-50">
                We’ll define your:
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-4 rounded-full bg-emerald-400" />
                  <span>
                    <span className="font-semibold">Positioning</span> – who
                    you are, who you serve, and why you&apos;re different.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-4 rounded-full bg-rose-400" />
                  <span>
                    <span className="font-semibold">Signature story</span> –
                    the narrative that builds trust and authority.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-4 rounded-full bg-sky-400" />
                  <span>
                    <span className="font-semibold">Content pillars</span> –
                    themes that keep you consistent and memorable.
                  </span>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-slate-900/70 p-4 text-xs text-slate-300">
                <p className="font-semibold text-slate-100">
                  Ready for your next chapter?
                </p>
                <p className="mt-1">
                  Share where you are today and where you want your brand to be.
                  I&apos;ll audit your current presence and outline a tailored
                  roadmap on our clarity call.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About / credibility */}
        <section
          id="about"
          className="mt-20 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        >
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Why personal branding
            </h2>
            <p className="mt-4 text-balance text-xl font-medium text-slate-50">
              People don&apos;t buy résumés—they buy clarity, conviction, and a
              story they can believe in.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Algorithms change. Platforms come and go. But a clear personal
              brand compounds over time. Together, we&apos;ll shape how you are
              perceived online so that your name becomes a shortcut for
              credibility in your space.
            </p>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  Typical outcomes
                </span>
                <span className="mt-1 text-sm text-slate-50">
                  Clear LinkedIn profile, content strategy, and positioning
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                90-day focus
              </span>
            </div>
            <ul className="space-y-3 text-xs text-slate-300 sm:text-sm">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>
                  Position yourself so that dream clients and roles immediately
                  understand the value you bring.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-400" />
                <span>
                  Build a content engine that feels authentic, not forced—no
                  dancing on camera required.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>
                  Show up consistently online with a clear voice and visual
                  presence that actually feels like you.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="mt-20 border-t border-white/10 pt-12"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                Coaching offers
              </h2>
              <p className="mt-3 text-xl font-medium text-slate-50">
                Choose the container that matches your ambition.
              </p>
            </div>
            <p className="max-w-md text-xs text-slate-300 sm:text-sm">
              Every engagement starts with a complimentary clarity call. If we
              both feel it&apos;s a fit, we&apos;ll tailor the structure and
              timeline to your goals.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Brand Audit Intensive
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  A focused 90-minute session to audit your existing online
                  presence and identify quick wins.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  <li>• Brand audit across LinkedIn and key platforms</li>
                  <li>• Positioning and messaging recommendations</li>
                  <li>• 7–10 day implementation roadmap</li>
                </ul>
              </div>
              <p className="mt-4 text-xs font-semibold text-slate-200">
                Best for: founders and professionals who want a clear outside
                perspective, fast.
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-rose-500/40 bg-gradient-to-b from-rose-500/20 via-slate-950 to-slate-950 p-5 shadow-[0_18px_60px_rgba(248,113,113,0.35)]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-rose-200">
                  Flagship
                </p>
                <h3 className="mt-1 text-sm font-semibold text-slate-50">
                  1:1 Brand Accelerator (8–12 weeks)
                </h3>
                <p className="mt-2 text-xs text-rose-50/80">
                  A high-touch container to rebuild your positioning, narrative,
                  and content system from the ground up.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-rose-50/80">
                  <li>• Weekly 60-min coaching and implementation calls</li>
                  <li>• Messaging, profile, and content pillar development</li>
                  <li>• Ongoing feedback on content and visibility plays</li>
                </ul>
              </div>
              <p className="mt-4 text-xs font-semibold text-rose-100">
                Best for: coaches, creators, and executives ready to invest in
                a category-defining personal brand.
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-50">
                  Ongoing Advisory
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  Monthly support to keep your brand evolving, relevant, and
                  visible as new opportunities arise.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  <li>• Monthly strategy sessions</li>
                  <li>• Asynchronous feedback on key content</li>
                  <li>• Quarterly brand check-ins and recalibration</li>
                </ul>
              </div>
              <p className="mt-4 text-xs font-semibold text-slate-200">
                Best for: established leaders who want a trusted partner for
                their ongoing brand.
              </p>
            </article>
          </div>
        </section>

        {/* Process */}
        <section
          id="process"
          className="mt-20 border-t border-white/10 pt-12"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                How we&apos;ll work together
              </h2>
              <p className="mt-3 text-xl font-medium text-slate-50">
                A simple, high-accountability process.
              </p>
            </div>
            <p className="max-w-md text-xs text-slate-300 sm:text-sm">
              Expect a mix of deep questioning, practical frameworks, and
              real-time feedback. My role is to draw out your unique edge and
              translate it into a clear, compelling brand.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            <li className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Step 01
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-50">
                Discovery & audit
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                We map your goals, review your current presence, and identify
                the perception gap between where you are and where you want to
                be.
              </p>
            </li>
            <li className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Step 02
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-50">
                Positioning & narrative
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                We shape your positioning, signature story, and content pillars,
                then translate them into your key platforms.
              </p>
            </li>
            <li className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Step 03
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-50">
                Visibility & momentum
              </h3>
              <p className="mt-2 text-xs text-slate-300">
                We co-create a content and visibility plan you can stick to,
                with systems to keep you consistent long after we finish.
              </p>
            </li>
          </ol>
        </section>

        {/* Social proof */}
        <section
          id="testimonials"
          className="mt-20 border-t border-white/10 pt-12"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                Client stories
              </h2>
              <p className="mt-3 text-xl font-medium text-slate-50">
                What happens when you lead with a clearer story.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <figure className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-xs text-slate-300">
              <p>
                &quot;Within 6 weeks, my LinkedIn started bringing in
                conversations with exactly the founders I wanted to work with.
                I&apos;ve doubled my consulting pipeline without posting more,
                just posting better.&quot;
              </p>
              <figcaption className="mt-4 text-[11px] font-semibold text-slate-100">
                SaaS consultant · Europe
              </figcaption>
            </figure>
            <figure className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-xs text-slate-300">
              <p>
                &quot;I finally feel like my online presence matches the level I
                operate at internally. The story we crafted has become the
                backbone of every talk, interview, and piece of content I
                share.&quot;
              </p>
              <figcaption className="mt-4 text-[11px] font-semibold text-slate-100">
                Product leader · US
              </figcaption>
            </figure>
            <figure className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/60 p-5 text-xs text-slate-300">
              <p>
                &quot;Om asked the questions I didn&apos;t know I needed. By the
                end of our work, I had a crystal clear niche, offers, and a
                content system that feels sustainable.&quot;
              </p>
              <figcaption className="mt-4 text-[11px] font-semibold text-slate-100">
                Coach & creator · India
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Application / CTA */}
        <section
          id="apply"
          className="mt-20 border-t border-white/10 pt-12"
        >
          <div className="grid gap-6 rounded-3xl border border-white/15 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] sm:p-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">
                Ready to build your brand?
              </h2>
              <p className="mt-3 text-lg font-medium text-slate-50">
                Tell me where you are today and what a &quot;magnetic&quot;
                personal brand would unlock for you.
              </p>
              <p className="mt-3 text-xs text-slate-300 sm:text-sm">
                I&apos;ll review your answers, audit your existing presence, and
                come prepared to our clarity call with specific ideas and
                recommendations. If we&apos;re not a fit, I&apos;ll still leave
                you with next steps.
              </p>
            </div>

            <form className="space-y-3 text-xs text-slate-100">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>
              <div>
                <label
                  htmlFor="role"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400"
                >
                  Current role / business
                </label>
                <input
                  id="role"
                  name="role"
                  placeholder="e.g. B2B SaaS founder, career coach, VP Product"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>
              <div>
                <label
                  htmlFor="goal"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400"
                >
                  What do you want your personal brand to do for you?
                </label>
                <textarea
                  id="goal"
                  name="goal"
                  rows={3}
                  placeholder="Share the outcomes you’re aiming for over the next 6–12 months."
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>
              <div>
                <label
                  htmlFor="link"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400"
                >
                  Main profile / website
                </label>
                <input
                  id="link"
                  name="link"
                  placeholder="Link to your LinkedIn, portfolio, or site"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none ring-0 transition placeholder:text-slate-500 focus:border-rose-400/70 focus:bg-slate-900 focus:ring-2 focus:ring-rose-500/40"
                />
              </div>
              <button
                type="button"
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-xs font-semibold tracking-tight text-slate-950 shadow-sm transition hover:bg-slate-100"
              >
                Submit interest &amp; request a call
              </button>
              <p className="text-[11px] text-slate-400">
                No spam, no pressure. I&apos;ll personally reply with next
                steps, typically within 2 business days.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} Personal Brand Studio · Coaching with Om
        Prabhu
      </footer>
    </div>
  );
}
