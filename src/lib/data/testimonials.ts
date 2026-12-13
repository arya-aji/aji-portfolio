export type Testimonial = { quote: string; name: string; role: string; link?: string };

// Real quotes only, with the person's full name and role, and their permission.
// The home page hides the section while this list is empty.
export const testimonials: Testimonial[] = [
	// { quote: '…', name: 'Full Name', role: 'Founder, Company', link: 'https://…' }
];
