import type { Metadata } from "next";
import { site, heritageLine } from "@/lib/site";
import PhotoSlot from "@/components/site/PhotoSlot";
import { PendingChip, PhoneCta } from "@/components/site/Pending";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Fifty years of PB Hughes — founded by Phil, run by Matthew, joined by Will. Three generations of building and maintaining homes across the West Midlands.",
};

/**
 * Flip to true once real scans are dropped into /public/archive — the
 * timeline then renders full archival photo frames instead of the compact
 * "archive photo to follow" chips (six empty frames read as absence, not
 * honesty).
 */
const ARCHIVE_READY = false;

/**
 * Milestones — `pendingYear` renders as a designed "to confirm" chip until
 * the family supplies real dates (CLIENT_TODO.md). Never invent years.
 */
const MILESTONES = [
  {
    year: site.foundingYear || null,
    pendingYear: "Founding year",
    title: "Phil picks up the tools",
    body: "Phil Hughes starts the firm that still carries his name. Gas and heating first, then whatever the customers needed next — which turned out to be everything.",
    archive: {
      src: "/archive/phil-early-years.jpg",
      label: "Archive photo: Phil in the early years",
      caption: "Phil, early days — photo from the family album",
    },
  },
  {
    year: "The van years",
    pendingYear: null,
    title: "Ten-plus vans on the road",
    body: "At its height the firm ran more than ten vans of tradesmen across the West Midlands. If you lived round here, odds are a PB Hughes van was parked on your street at some point.",
    archive: {
      src: "/archive/vans.jpg",
      label: "Archive photo: the PB Hughes vans, 70s–90s",
      caption: "The fleet, somewhere in the West Midlands",
    },
  },
  {
    year: null,
    pendingYear: "CORGI year",
    title: "CORGI registered",
    body: "Gas registration meant CORGI back then. When the register became Gas Safe in 2009, we carried straight over — same firm, same standard, new badge.",
    archive: {
      src: "/archive/corgi-certificate.jpg",
      label: "Scan: original CORGI registration certificate",
      caption: "The original CORGI certificate",
    },
  },
  {
    year: null,
    pendingYear: "Handover year",
    title: "Matthew takes it on",
    body: "Phil's son Matthew grew up around the trade and took over the running of the firm. Smaller and tighter than the ten-van days — deliberately. Every job gets a Hughes on it.",
    archive: null,
  },
  {
    year: null,
    pendingYear: "Year Will joined",
    title: "Will makes it three generations",
    body: "Matthew's son Will joined the firm. Three generations in, the surname on the van is still the person turning up to your door.",
    archive: null,
  },
  {
    year: "Today",
    pendingYear: null,
    title: "Same standards, better tools",
    body: "Fifty years of doing it properly, now with certificate tracking, photo records of every job, and one number that always gets answered by a Hughes.",
    archive: null,
  },
] as const;

/** Bios are drafts awaiting sign-off — flagged with a designed chip, not raw brackets. */
const TEAM = [
  {
    name: "Phil Hughes",
    role: "Founder",
    photo: "/team/phil.jpg",
    bio: "Started the firm 50 years ago with a van and a gas qualification. Built it into one of the busiest maintenance firms in the area. Still the standard everything gets measured against.",
  },
  {
    name: "Matthew Hughes",
    role: "Director",
    photo: "/team/matthew.jpg",
    bio: "Runs the business day to day. If you ring the number on this site, this is usually who answers. Prices the work, runs the jobs, makes the call when your certificate's due.",
  },
  {
    name: "Will Hughes",
    role: "Third generation",
    photo: "/team/will.jpg",
    bio: "Matthew's son, on the tools and learning the trade the same way his dad did — by doing every job that comes through the door properly.",
  },
] as const;

const VALUES = [
  "Turn up when we said we would.",
  "Tell you straight if it doesn't need doing.",
  "Price the job, not the postcode.",
  "Leave it cleaner than we found it.",
  "If it's not right, we come back. No argument.",
] as const;

export default function AboutPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint">
            Our story
          </p>
          <h1
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-5 max-w-[15ch] text-[length:var(--text-display)] font-bold leading-[1.02] tracking-[-0.025em] text-navy-900"
          >
            Fifty years. Three names. One standard.
          </h1>
          <p
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="mt-6 max-w-[54ch] text-[length:var(--text-lead)] text-ink-soft"
          >
            PB Hughes has been building and maintaining homes {heritageLine()}.
            Founded by Phil, run by his son Matthew, joined by Matthew&rsquo;s
            son Will. This is the long version.
          </p>
        </div>
      </section>

      {/* ============ TIMELINE — the signature moment ============ */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="mx-auto max-w-4xl px-5 py-[length:var(--space-section)] sm:px-8">
          <ol className="timeline relative space-y-16 sm:space-y-20">
            {MILESTONES.map((m) => (
              <li key={m.title} data-reveal className="relative pl-10 sm:pl-16">
                <span aria-hidden="true" className="timeline-dot" />
                {m.year ? (
                  <p className="tnum font-display text-lg font-bold text-ink-faint">{m.year}</p>
                ) : (
                  <p>
                    <PendingChip label={m.pendingYear ?? "Year"} />
                  </p>
                )}
                <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  {m.title}
                </h2>
                <p className="mt-3 max-w-[56ch] text-ink-soft">{m.body}</p>
                {m.archive ? (
                  ARCHIVE_READY ? (
                    <figure className="archival mt-6 max-w-sm">
                      <PhotoSlot
                        src={m.archive.src}
                        alt={m.archive.caption}
                        label={m.archive.label}
                        aspect="aspect-[4/3]"
                      />
                      <figcaption className="mt-2 text-sm italic text-ink-faint">
                        {m.archive.caption}
                      </figcaption>
                    </figure>
                  ) : (
                    <p className="mt-4" data-drop-path={`/public${m.archive.src}`}>
                      <PendingChip label={m.archive.label} />
                    </p>
                  )
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ THE THREE OF THEM ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="text-[length:var(--text-h2)] text-navy-900">
            Who you&rsquo;re dealing with
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {TEAM.map((person, i) => (
              <article
                key={person.name}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <PhotoSlot
                  src={person.photo}
                  alt={`${person.name}, ${person.role}`}
                  label={`Photo: ${person.name}`}
                  aspect="aspect-[3/4]"
                  placeholder
                />
                <h3 className="mt-5 font-display text-2xl font-bold text-navy-900">{person.name}</h3>
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-faint">
                  {person.role}
                </p>
                <p className="mt-3">
                  <PendingChip label="Draft bio, awaiting sign-off" />
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{person.bio}</p>
              </article>
            ))}
          </div>

          <figure data-reveal className="mt-16">
            <PhotoSlot
              src="/team/three-generations.jpg"
              alt="Phil, Matthew and Will Hughes together"
              label="Photo: all three generations together"
              aspect="aspect-[21/9]"
              sizes="(min-width: 1024px) 1100px, 100vw"
              placeholder
            />
            <figcaption className="mt-3 text-sm italic text-ink-faint">
              Phil, Matthew and Will — three generations of the same firm.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ============ VALUES — things a builder would actually say ============ */}
      <section className="bg-navy-900 text-on-navy">
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="text-[length:var(--text-h2)]">
            How we work
          </h2>
          <ul className="mt-10 max-w-3xl">
            {VALUES.map((v, i) => (
              <li
                key={v}
                data-reveal
                style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
                className="flex items-baseline gap-5 border-t border-line-navy py-5 last:border-b"
              >
                <span className="tnum shrink-0 font-display text-lg font-bold text-on-navy-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display text-xl font-bold sm:text-2xl">{v}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ CLOSE ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-[length:var(--space-section)] sm:px-8">
          <h2 data-reveal className="max-w-[18ch] text-[length:var(--text-h1)] text-navy-900">
            Fifty years in, we still answer the phone.
          </h2>
          <div data-reveal className="mt-8">
            <PhoneCta />
          </div>
        </div>
      </section>
    </>
  );
}
