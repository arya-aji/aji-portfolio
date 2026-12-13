export type Testimonial = { quote: string; name: string; role?: string; link?: string };

// Real quotes only, with the person's permission. Add the role when they confirm it.
// The home page hides the section while this list is empty.
export const testimonials: Testimonial[] = [
	{
		quote:
			'Aji is incredibly fast and proactive! He always kept us in the loop with regular updates without us having to chase him. Highly recommended! ⭐',
		name: 'Yusuf',
		role: 'CTO'
	}
];
