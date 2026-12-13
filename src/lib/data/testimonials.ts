export type Testimonial = { quote: string; name: string; role?: string; link?: string };

// Real quotes only, with the person's permission. Add the role when they confirm it.
// The home page hides the section while this list is empty.
export const testimonials: Testimonial[] = [
	{ quote: 'The work was finished very fast, beyond the brief I gave.', name: 'Yusuf' }
];
