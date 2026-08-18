import { site } from "@/lib/site";
import { supabaseConfigured } from "@/lib/env";
import { EmailLink, PendingChip } from "@/components/site/Pending";

/**
 * Landlord enquiry form — plain HTML POST so it works with JS disabled.
 * The /api/enquiry route validates, rate-limits and redirects to /thanks.
 * Degrades to a call-us block until Supabase env vars exist.
 */
export default function LandlordEnquiryForm() {
  if (!supabaseConfigured) {
    return (
      <div className="rounded-md border border-line bg-card p-8 shadow-[var(--shadow-card)]">
        {site.phoneIsReal ? (
          <>
            <p className="font-display text-xl font-bold text-navy-900">
              Quickest way: pick up the phone.
            </p>
            <p className="mt-3 text-ink-soft">
              Tell us what you&rsquo;ve bought or what you&rsquo;re planning and
              we&rsquo;ll talk it through properly.
            </p>
            <a
              href={site.phoneHref}
              className="tnum mt-6 inline-block rounded-sm bg-navy-800 px-6 py-3.5 text-lg font-semibold text-on-navy hover:bg-navy-700"
            >
              Call {site.phone}
            </a>
          </>
        ) : (
          <>
            <p className="font-display text-xl font-bold text-navy-900">
              Enquiries open here shortly.
            </p>
            <p className="mt-3 text-ink-soft">
              The phone number and enquiry form land on this page the moment
              they&rsquo;re confirmed. What a walkthrough covers when they do:
              we walk the property with you, tell you straight what it needs
              and what it doesn&rsquo;t, and price the lot as one job.
            </p>
            <p className="mt-5">
              <PendingChip label="Phone & form" />
            </p>
          </>
        )}
        <p className="mt-3 text-sm text-ink-faint">
          {site.emailIsReal ? (
            <>
              Or email <EmailLink className="link-under font-medium" />
            </>
          ) : null}
        </p>
        {/* proof where the decision happens */}
        <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
          Gas Safe registered {`·`} Fully insured {`·`} References from recent
          customers on request
        </p>
      </div>
    );
  }

  return (
    <form
      method="post"
      action="/api/enquiry"
      className="rounded-md border border-line bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
    >
      <input type="hidden" name="kind" value="landlord" />
      {/* honeypot */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="ll-company">Leave this field blank</label>
        <input id="ll-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ll-name">Your name</label>
          <input className="input" id="ll-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="ll-phone">Phone</label>
          <input className="input" id="ll-phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div>
          <label className="label" htmlFor="ll-email">Email</label>
          <input className="input" id="ll-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="ll-count">Properties owned</label>
          <select className="input" id="ll-count" name="property_count" defaultValue="1" required>
            <option value="1">1</option>
            <option value="2-5">2–5</option>
            <option value="6-15">6–15</option>
            <option value="15+">More than 15</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="ll-postcode">Postcode area</label>
          <input
            className="input"
            id="ll-postcode"
            name="postcode_area"
            type="text"
            placeholder="e.g. B90"
            required
            autoComplete="postal-code"
          />
        </div>
        <div>
          <label className="label" htmlFor="ll-need">What do you need?</label>
          <select className="input" id="ll-need" name="need" defaultValue="refurb" required>
            <option value="refurb">Refurb / rent-ready work</option>
            <option value="maintenance">Ongoing maintenance</option>
            <option value="gas-certs">Gas safety certificates</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="ll-message">Tell us about the property or portfolio</label>
          <textarea className="input" id="ll-message" name="message" rows={5} required />
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 w-full rounded-sm bg-navy-800 px-6 py-4 text-lg font-semibold text-on-navy transition-colors duration-[var(--dur-micro)] hover:bg-navy-700 sm:w-auto"
      >
        Book a portfolio walkthrough
      </button>
      <p className="mt-3 text-sm text-ink-faint">
        No obligation. We&rsquo;ll ring you back to talk it through.
      </p>
      <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
        Gas Safe registered {`·`} Fully insured {`·`} References from recent
        customers on request
      </p>
    </form>
  );
}
