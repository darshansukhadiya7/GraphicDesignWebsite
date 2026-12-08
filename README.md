# A&M Graphic Designers Website

A premium React + Vite static website for A&M Graphic Designers, an Ahmedabad-based creative agency offering brand identity, web design, packaging, social media, and printing services.

## Features

- High-end premium creative agency design system
- Sticky transparent navigation with mobile menu
- Animated hero with a creative-workspace photo composition
- Services, portfolio, process, industries, and contact sections
- Centered section labels and headings
- Compact service and portfolio grids with six-item previews and load-more controls
- Animated service and project detail modals
- Industry photography, hover states, and a horizontal-to-vertical process timeline
- Contact inquiries sent through EmailJS with inline success and error feedback
- WhatsApp enquiry link
- Clientele and testimonial sections with Google review links
- SEO metadata, robots.txt, sitemap.xml, and structured data
- Framer Motion and custom CSS animation system

## Clientele and testimonials

The **OUR CLIENTELE** section contains the requested brand-focused copy and a carousel of industry categories with generic icons; it does not claim these icons are client company logos. The separate “Industries We Serve” heading is omitted. A “LET'S CREATE SOMETHING GREAT” contact callout follows, then the **CLIENT TESTIMONIALS** introduction and a success-story box with the supplied feedback copy and Google review links. **View All Reviews** opens the Google review panel, and **Write a Google Review** opens the review submission page. No Google Places API key or reviews backend is needed.

## EmailJS contact form

The Contact form uses `@emailjs/browser`. Configure these values in a local root `.env` file:

```env
VITE_EMAILJS_SERVICE_ID=YOUR_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID=YOUR_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY
```

In the EmailJS template, use `{{name}}`, `{{email}}`, `{{phone}}`, `{{service}}`, and `{{project_details}}`. Empty project details are sent as `Not provided`. Replace the local `.env` placeholders with the values from the EmailJS dashboard; `.env` is ignored by Git.

For Vercel, open the project’s **Settings → Environment Variables** and add all three `VITE_EMAILJS_*` variables for the required environments. Redeploy after adding or changing them. The EmailJS public key is intended for browser use; do not put a private key or email-provider password in the Vite environment.

Replace the placeholder values in `.env` with the IDs and public key from your EmailJS dashboard, then restart Vite with `npm run dev`. The form includes a visually hidden honeypot field for basic spam filtering.
