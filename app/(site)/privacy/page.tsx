import type { Metadata } from "next";
import { site } from "@/lib/site";
import { EmailLink, PendingChip } from "@/components/site/Pending";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How PB Hughes Services handles the personal details you send us.",
};

/** Plain-English UK GDPR policy (BUILD_PROMPT.md §10). No cookies beyond essential. */
export default function PrivacyPage() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="text-[length:var(--text-h1)] font-bold text-navy-900">Privacy</h1>
        <p className="mt-4 text-ink-faint text-sm">
          Last updated: August 2026 {`·`} {site.name}, {site.serviceArea}
        </p>

        <div className="prose-pbh mt-10 space-y-8 text-ink-soft">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">The short version</h2>
            <p className="mt-3">
              If you get in touch through this site — by enquiry form once
              it&rsquo;s live, or by phone or email — we get the details you give
              us and we use them to ring or email you back about your job.
              That&rsquo;s it. We don&rsquo;t sell your details, we don&rsquo;t send marketing, and
              this site sets no advertising or analytics cookies — only the
              essential ones needed for the site to work.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">What we collect and why</h2>
            <p className="mt-3">
              When you contact us through this site — by enquiry form, email
              or phone — we get your name, contact details and whatever you
              tell us about the job. Landlords may also tell us how many
              properties they have and the postcode area. We collect this for
              one reason: so we can contact you about the work you asked about.
              The legal basis is &ldquo;legitimate interest&rdquo; — you asked us to get
              in touch, and we do.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">Where it lives and how long we keep it</h2>
            <p className="mt-3">
              Enquiry details are stored securely in our booking system
              (hosted by Supabase in the EU) and may trigger an email
              notification to us (sent via Resend). We keep them while the job
              is live and for up to two years afterwards, in case you come
              back to us about the same work. Job records we&rsquo;re legally
              required to keep (like gas safety certificates) are kept as long
              as the law says.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">Your rights</h2>
            <p className="mt-3">
              You can ask us what we hold about you, ask us to correct it, or
              ask us to delete it. Ring us{" "}
              {site.phoneIsReal ? (
                <>
                  on{" "}
                  <a href={site.phoneHref} className="link-under tnum font-semibold text-navy-800">
                    {site.phone}
                  </a>
                </>
              ) : (
                <PendingChip label="Phone number" />
              )}{" "}
              or email <EmailLink className="link-under font-semibold text-navy-800" /> and
              we&rsquo;ll sort it. If you&rsquo;re not happy with how we&rsquo;ve handled
              your data, you can complain to the Information Commissioner&rsquo;s
              Office at{" "}
              <a href="https://ico.org.uk" className="link-under font-semibold text-navy-800" rel="noopener">
                ico.org.uk
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">Cookies</h2>
            <p className="mt-3">
              No tracking, no advertising, no analytics. The only cookies this
              site can set are the essential ones that keep our own staff
              signed in to the private office area we use to run jobs — as a
              visitor you get none at all. That&rsquo;s why there&rsquo;s no cookie
              banner — there&rsquo;s nothing to consent to.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
