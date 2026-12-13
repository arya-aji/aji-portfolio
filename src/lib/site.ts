export const site = {
	url: 'https://aryaaji.com',
	name: 'Arya Aji Kusuma',
	shortName: 'Arya Aji',
	role: 'Freelance full-stack, data and automation developer',
	email: 'hello@aryaaji.com',
	location: 'Jakarta, Indonesia',
	upwork: 'https://www.upwork.com/freelancers/aryaajik',
	github: 'https://github.com/arya-aji',
	linkedin: 'https://www.linkedin.com/in/arya-aji-kusuma',
	ogImage: '/og.png',
	/** Cal.com or Calendly link for the free 20-minute call. Empty: buttons go to the contact form. */
	booking: '',
	/** Starting price of the audit, e.g. '$290'. Empty: shown as "Fixed price". */
	auditPrice: ''
} as const;

/** Where every call button points. */
export const bookingHref = site.booking || '/#contact';

/** Button words: "Book" only when a booking link exists, otherwise the buttons open the contact form. */
export const ctaShort = site.booking ? 'Book a free call' : 'Request a free call';
export const ctaLong = site.booking ? 'Book a free 20-minute call' : 'Request a free 20-minute call';

// Anchors on the home page.
export const nav = [
	{ href: '/#services', label: 'Services' },
	{ href: '/#work', label: 'Case studies' },
	{ href: '/#faq', label: 'FAQ' },
	{ href: '/notes', label: 'Notes' },
	{ href: '/#contact', label: 'Contact' }
] as const;
