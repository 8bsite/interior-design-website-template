# Pervenche: interior design website template (Next.js)

A one-page website for an interior colour studio or interior designer: method, projects, paints, fixed prices, questions and a contact form. Built with Next.js (App Router, TypeScript, static export). It is the Next.js version of the Pervenche template, converted from the pure HTML and CSS version, which looks and behaves the same.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```

## Where things are
- `app/page.tsx`: the page, one component per section in `components/sections/`.
- `components/ui/`: the interactive parts: `NavMenu.tsx` (menu overlay, bar that hides on scroll) and `ContactForm.tsx`.
- `styles/` and `app/globals.css`: the template's CSS; keep the import order.
- `lib/motion/`: the scroll motion kit and the section animation scripts, started by `components/Motion.tsx`.
- `app/layout.tsx`: fonts, metadata and the motion switch.

## Make it yours
Replace the demo text, the name Pervenche, the photos (add them to CREDITS.md) and the placeholder contact details. The contact form sends nothing until you connect a form service in `components/ui/ContactForm.tsx`. `AGENTS.md` lists what to keep, what to replace and what to ask the owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-roboto-serif`, `font-google-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
See `LICENSE` and `CREDITS.md`.
