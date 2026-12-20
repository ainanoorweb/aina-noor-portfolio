// Real client quotes only. Never invent quotes.
// When adding real quotes, set SHOW_TESTIMONIALS = true in site.ts.
export type Testimonial = { quote: string; name: string; role: string; brand: string; stars?: number; placeholder?: boolean };

export const testimonials: Testimonial[] = [
  {
    quote: "[[TBD: client quote]]",
    name: "[[TBD: name]]",
    role: "[[TBD: role]]",
    brand: "[[TBD: brand]]",
    stars: 5,
    placeholder: true,
  },
];
