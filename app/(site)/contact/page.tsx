import type { Metadata } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { supabaseConfigured } from "@/lib/env";
import { EmailLink, GasSafeBadge, PendingChip } from "@/components/site/Pending";

export const metadata: Metadata = {
  title: "Contact",
  description: `Ring PB Hughes or send the job details over — building maintenance, heating and refurbs across ${site.serviceArea}.`,
};

const ERRORS: Record<string, string> = {
  invalid: "Something in the form didn't look right — check the fields and try again, or just ring us.",
  rate: "That's a few tries in a row — give it ten minutes, or ring us and we'll sort it now.",
  unavailable: "The form couldn't send just now. Ring us instead — it's quicker anyway.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const errorMsg = error ? (ERRORS[error] ?? ERRORS.unavailable) : null;

  return (
    <>
      {/* ============ PHONE-FIRST HERO ============ */}
      <section>
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint">
            Contact
          </p>
          <h1
            data-reveal
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-5 max-w-[16ch] text-[length:var(--text-h1)] font-bold text-navy-900"
          >
            {site.phoneIsReal
              ? "The phone gets answered. Start there."
              : "Here's how reaching us will work."}
          </h1>

          {site.phoneIsReal ? (
            <a
              data-reveal
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              href={site.phoneHref}
              className="tnum mt-6 inline-block font-display text-[clamp(2.2rem,1.2rem+4.5vw,4.5rem)] font-bold tracking-tight text-navy-800 underline decoration-steel-light decoration-2 underline-offset-8 transition-colors hover:text-navy-600"
            >
              {site.phone}
            </a>
          ) : (
            <p
              data-reveal
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              className="mt-6 flex flex-wrap items-center gap-3 font-display text-[clamp(1.8rem,1rem+3.5vw,3.5rem)] font-bold tracking-tight text-steel-light"
            >
              <span aria-hidden="true">0&#8202;— &#8202;— &#8202;— &#8202;—</span>
              <PendingChip label="Phone number" />
            </p>
          )}

          <div
            data-reveal
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
            className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <GasSafeBadge />
            <p className="max-w-[44ch] text-ink-soft">
              {site.phoneIsReal
                ? "Answered by a Hughes, not a call centre. Under a floor when you ring? Leave a message — we do call back."
                : "The number lands here the moment it's confirmed. When it does, a Hughes answers it — not a call centre."}
            </p>
          </div>
        </div>
      </section>

      {/* ============ FORM + SERVICE AREA ============ */}
      <section className="border-t border-line bg-paper-deep/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-[length:var(--space-section)] sm:px-8 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <h2 className="text-[length:var(--text-h3)] font-bold text-navy-900">
              Rather write it down?
            </h2>

            {errorMsg ? (
              <p
                role="alert"
                className="mt-5 rounded-sm border border-[var(--color-danger)] bg-danger-soft px-4 py-3 text-[0.95rem] font-medium text-danger"
              >
                {errorMsg}
              </p>
            ) : null}

            {supabaseConfigured ? (
              <form method="post" action="/api/enquiry" className="mt-6 rounded-md border border-line bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
                <input type="hidden" name="kind" value="contact" />
                <div className="hp" aria-hidden="true">
                  <label htmlFor="c-company">Leave this field blank</label>
                  <input id="c-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="c-name">Your name</label>
                    <input className="input" id="c-name" name="name" type="text" required autoComplete="name" />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-phone">Phone</label>
                    <input className="input" id="c-phone" name="phone" type="tel" required autoComplete="tel" />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-email">Email</label>
                    <input className="input" id="c-email" name="email" type="email" required autoComplete="email" />
                  </div>
                  <div>
                    <label className="label" htmlFor="c-job">What kind of job?</label>
                    <select className="input" id="c-job" name="job_type" defaultValue="heating-gas" required>
                      {services.map((s) => (
                        <option key={s.anchor} value={s.anchor}>
                          {s.title}
                        </option>
                      ))}
                      <option value="not-sure">Not sure — it&rsquo;s just broken</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label" htmlFor="c-message">What needs doing?</label>
                    <textarea
                      className="input"
                      id="c-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="e.g. Boiler's cutting out after ten minutes, house in B90"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full rounded-sm bg-navy-800 px-6 py-4 text-lg font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700 sm:w-auto"
                >
                  Send it over
                </button>
                <p className="mt-3 text-sm text-ink-faint">
                  No obligation. We&rsquo;ll ring you back with a straight answer.
                </p>
                <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
                  Gas Safe registered {`·`} Fully insured {`·`} References from
                  recent customers on request
                </p>
              </form>
            ) : (
              /* pre-launch state: the written path isn't live yet, so this
                 card sells the phone call properly instead of apologising */
              <div className="mt-6 rounded-md border border-line bg-card p-8 shadow-[var(--shadow-card)]">
                <p className="font-display text-2xl font-bold text-navy-900">
                  {site.phoneIsReal
                    ? "Skip the typing. Tell us down the phone."
                    : "One number, answered by a Hughes."}
                </p>
                <p className="mt-3 max-w-[48ch] text-ink-soft">
                  {site.phoneIsReal
                    ? "Describe the job in your own words — what's broken, what you're planning, roughly where you are. Two minutes on the phone beats twenty in a form, and you'll get a straight answer on the spot."
                    : "The number and the enquiry form are the last two pieces going onto this page. When they're live, this is the deal:"}
                </p>
                <ul className="mt-6 space-y-3 border-t border-line pt-5 text-[0.95rem] text-ink-soft">
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                    No call centre, no hold music — a Hughes answers
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                    Straight yes/no on whether it&rsquo;s our kind of job
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="h-[7px] w-[7px] shrink-0 translate-y-[-1px] rounded-full bg-navy-700" />
                    Rough price over the phone where we honestly can
                  </li>
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  {site.phoneIsReal ? (
                    <a
                      href={site.phoneHref}
                      className="tnum rounded-sm bg-navy-800 px-6 py-3.5 text-lg font-semibold text-on-navy hover:bg-navy-700"
                    >
                      Call {site.phone}
                    </a>
                  ) : (
                    <PendingChip label="Phone & form" />
                  )}
                  {site.emailIsReal ? (
                    <span className="text-sm text-ink-soft">
                      or email <EmailLink className="link-under font-semibold text-navy-800" />
                    </span>
                  ) : null}
                </div>
                {/* proof at the decision point */}
                <p className="mt-6 border-t border-line pt-4 text-sm text-ink-soft">
                  Gas Safe registered {`·`} Fully insured {`·`} References from
                  recent customers on request
                </p>
              </div>
            )}
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <h2 className="text-[length:var(--text-h3)] font-bold text-navy-900">Where we work</h2>
            <p className="mt-4 max-w-[44ch] text-ink-soft">
              Based in {site.serviceArea}. If you&rsquo;re not sure whether
              we cover you, ring — for the right job we travel.
            </p>
            {/* map placeholder — no API-key dependency in v1 */}
            <div
              role="img"
              aria-label={`Map of our service area: ${site.serviceArea} (map to follow)`}
              className="mt-6 flex aspect-[4/3] flex-col justify-between rounded-md border border-line bg-paper-deep p-4 text-ink-faint"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
                Map to follow
              </span>
              <span className="text-xs">Service area map — {site.serviceArea}</span>
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              Email: <EmailLink className="link-under font-medium" />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
