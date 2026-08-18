/**
 * Testimonials ship EMPTY on purpose (BUILD_PROMPT.md — no invented reviews,
 * ever). When the Hughes family supplies real reviews, add them here and the
 * home page section switches from its placeholder state automatically.
 */

export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Landlord, 6 properties" or "Homeowner, Shirley" */
  context: string;
}

export const testimonials: Testimonial[] = [];
