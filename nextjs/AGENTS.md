# AGENTS.md: interior design website template (Next.js)

One-page website for an interior colour studio or interior designer, with a method, projects, paints, fixed prices and a contact form. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animation plus a small motion kit in `lib/motion/`. Run `npm run build` after every change: it type-checks and must pass. This project is a conversion of the pure HTML and CSS version of the same page; keep its look and behaviour.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts (client components): `components/ui/NavMenu.tsx` (menu overlay, bar hiding on scroll; selectors `.nav__menu` `.nav__close`) and `components/ui/ContactForm.tsx` (`.contact__form` `.contact__status`).
- Selectors the scene scripts use:
  - method: `.method__tile`
  - alphabet: `.alphabet__g` `.alphabet__entry` `.alphabet__letter`
  - rooms: `.rooms__stage` `.rooms__head` `.rooms__sheet` `.rooms__photo`
  - light: `.light__hour` `.light__wall`
  - sittings: `.sittings__chain` `.sittings__slide` `.sittings__line` `.sittings__pip`
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Colour first` is 12.
- The contact word "Bonjour" is one span per letter with `--len` 7 (the character count); change both together if the word changes.
- The Sittings section is drawn for four: the SVG chain places four rings at fixed cx positions (150, 383, 617, 850) with per-ring colours set by nth-child in the CSS, the sittings scene slides rings two to four by fixed distances (233, 467 and 700 px), and the steps grid has four columns; to change the number, edit the rings, their colours, those slide rules and the steps together.
- The tiles, rings, petals, sparkles, the sunlit wall and the lamp are CSS and SVG, not images: recolour them through the five colour variables in `styles/` (tokens).
- The six paint cards each take their colour from a class (`paints__card--pervenche`, `--bonbon` and so on), and the paints scene CSS gives each class its own slide range; rename a class in the colour rule and the scene rules together.
- Colours: `--color-1` #f6f6f9 (page ground, navigation bar, text on the periwinkle bands and the menu overlay), `--color-2` #5767c2 (body text and headings, rules, the quote, price and sittings bands, the menu overlay, the daylight wall), `--color-3` #fbb3c9 (glossary discs, plus and ring tiles, button hover dot, one paint card, the open question icon), `--color-4` #dde833 (Commissions and form buttons, price pills, the opening tile's fill, one paint card, the lamp), `--color-5` #242b68 (text on lime and pink, form text, the opening button, focus outlines, the darkest paint card). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email, phone, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a colour walk buttons in the first section and in the Commissions heading: now `#contact`; owner's target: the online booking page, or keep `#contact` once the form is connected.
- See the rooms tile in the first section: now `#rooms`; owner's target: keep, or a page with the full portfolio.
- Contact form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `room`, `message`): it checks the required fields and shows a thank-you line, nothing is sent. Owner's target: a form service (Formspree, Netlify Forms) or an own endpoint: post `new FormData(form)` in `onSubmit` before showing the line, or delete the form.
- Instagram and Pinterest links in the footer (`components/sections/Footer.tsx`): now the home pages https://www.instagram.com/ and https://www.pinterest.com/; owner's target: own profile addresses.
- The name Pervenche (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (7, Unsplash: method 1, rooms 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: Colour walk €280, One-room drawing €1,900, Light score €850, Whole-home specimen from €7,400, "Fixed prices, written down before we start" and "bought at cost and never marked up" (Prices).
- Location and address: Lyon (title, description, nav, footer), "1 Example Street, 69000 Lyon, France" (Contact, Footer); phone +33 4 00 00 00 00 and bonjour@pervenche.example are placeholders.
- Hours and replies: "Tuesday to Saturday, 10 to 6" (Contact), "Replies within two days" (contact strip and thank-you line), "Studio visits by appointment" (menu, contact strip).
- Projects: Salon Grenadine, Lilac attic, Pâtisserie Mauve, Teal guest room, Café Lilas, Velvet duplex, with towns (Lyon, Annecy, Grenoble, Valence, Geneva) and years 2023 to 2025 (Rooms). Names like these read as real businesses: replace them with the studio's own projects (Rooms, Voices).
- Client quotes and names: Inès and Paul, Clara Morel, Salomé Roux, with their projects (Voices).
- Process promises: four meetings "never more", three weeks from the first sitting to the specimen sheet and two more for the painters, swatches a metre square on your walls, a tin of every shade left behind (Sittings, Faq, Paints).
- Service area: colour walks "within two hours of Lyon by train", drawings and light scores made remotely from photos, plans and a video call (Faq).
- The paints: six house paints mixed in Lyon from three pigments, each with a pairing; sold only within a commission (Paints, Faq).
- Colour walk contents: two hours in your rooms and a written palette (Prices, Sittings); the Light score covers lamps, colour temperatures, dimmers and switch positions (Prices).
- Studio claims: "Created with patience in Lyon" and "Our blue, and our name" in the glossary entry for Pervenche (Footer, Alphabet).

## Known limits
- Without JavaScript the Menu button cannot open the overlay and the form posts back to the page instead of showing the thank-you line; on phones the top links are hidden, but the footer repeats Method, Rooms, Paints, Prices and Questions.
- Without CSS scroll-driven animation support (Firefox today) the page shows its finished layout with ordinary scrolling: photos sit in their frames, paint cards stand side by side in a grid, the daylight wall shows noon and the rings sit in their chain; the opening's load-in and the socket dot's drift still play, and the bar still hides on scroll. With reduced motion on, those stop too, while the bar still hides on scroll.
- Counts are fixed in the scene CSS: six paint cards (`--paints-n: 6` and one slide range per card class), four price rows on phones (nth-of-type rules) and four rings; an extra item stays still unless its rules are added.
- The contact word's rising letters and the pink dot's hops onto the j are written in the contact scene CSS for Bonjour; a new word needs those rules rewritten, or the dot removed.
- The A to Z wall and the sunlit wall are decorative and hidden from screen readers; the glossary and the hour list carry the content.
- On phones the daylight wall sits above its text, so it has scrolled away by the time the Night line is read, and the ring chain is small (about 90 px rings).
- The alphabet wave stretches letters only to 85% width, because only that part of the font's width axis is loaded.
- Fonts load from Google Fonts and photos from Unsplash, so a first visit needs a network connection.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Pervenche left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` or `on-primary` #f6f6f9, `primary` or `on-surface` #5767c2, `secondary` or `accent-pink` #fbb3c9, `tertiary` or `accent-lime` #dde833, `ink` or `on-accent` #242b68. Fonts: `font-roboto-serif`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Method.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
