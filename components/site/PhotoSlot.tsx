import Image from "next/image";

/**
 * Photography slot. While a photo is pending it renders a quiet solid-tone
 * block carrying the exact drop-in path, so Cieran can add real images to
 * /public without code changes (BUILD_PROMPT.md §2 — no stock, no AI people).
 */
export default function PhotoSlot({
  src,
  alt,
  label,
  placeholder = false,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  tone = "light",
  className = "",
}: {
  src: string;
  alt: string;
  /** shown on the placeholder block, e.g. "Photo: Phil with the vans" */
  label: string;
  placeholder?: boolean;
  aspect?: string;
  sizes?: string;
  tone?: "light" | "navy";
  className?: string;
}) {
  if (placeholder) {
    return (
      <div
        role="img"
        aria-label={`${label} (photo to follow)`}
        // drop-in path stays machine-readable for Cieran (inspect element /
        // README), never visitor-facing
        data-drop-path={`/public${src}`}
        className={`${aspect} ${className} flex flex-col justify-between overflow-hidden rounded-md border p-4 ${
          tone === "navy"
            ? "border-line-navy bg-navy-800 text-on-navy-soft"
            : "border-line bg-paper-deep text-ink-faint"
        }`}
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
          Photo to follow
        </span>
        <span className="text-xs leading-snug">{label}</span>
      </div>
    );
  }

  return (
    <div className={`${aspect} ${className} relative overflow-hidden rounded-md`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
