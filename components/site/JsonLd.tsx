import { site } from "@/lib/site";

/**
 * LocalBusiness / HomeAndConstructionBusiness structured data.
 * Real data only (BUILD_PROMPT.md §2) — Gas Safe number and founding year
 * appear once their env vars are set, never invented.
 */
export default function JsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description:
      "Family-run building maintenance firm — gas engineers by trade. Refurbishments, extensions, heating and landlord property maintenance.",
    url: site.url,
    areaServed: site.serviceArea,
    image: `${site.url}/og.png`,
  };
  if (site.phoneIsReal) data.telephone = site.phone;
  if (!site.email.startsWith("{{")) data.email = site.email;
  if (site.foundingYear) data.foundingDate = site.foundingYear;
  if (site.gasSafeNo) {
    data.hasCredential = {
      "@type": "EducationalOccupationalCredential",
      name: `Gas Safe registered, No. ${site.gasSafeNo}`,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
