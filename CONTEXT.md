# Portfolio context

Handover for a new chat: what the site is, which sites inspired it, how each part was built, the decisions behind it, and what is left. Last updated 2026-12-31.

Update this file when a section is added or a decision changes.

## Rules for working here

- Work only on `master`. No branches.
- Commit or push only when asked.
- Change only what was asked. If a request is about the tags, do not also move the date.
- Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code (see `AGENTS.md`).
- Do not invent links, numbers or claims about work experience. Use a placeholder and say so.
- Do not add dependencies without asking.
- When a request names a reference site, open that site or its source and measure it. Do not guess from the screenshot.
- Check in light and dark mode and at phone widths (390 and 320px), then run `npx tsc --noEmit`, eslint on the changed files, and `npm run build`.

## Stack

Next.js 16.3.8 (App Router, Turbopack), React 19, Tailwind v4, `motion`, `lucide-react`, `react-icons`, `next-themes`, Geist fonts. The home page is one static page, refreshed once a day.

## Sites that inspired it

| Site | What we took from it |
|---|---|
| [chanhdai.com](https://chanhdai.com) ([source](https://github.com/ncdai/chanhdai.com), MIT) | Thin full-width layout lines and their colour, square project covers, blog rows based on his Education section, thin scrollbar, scroll-to-top button, look of the search box |
| [rinkitadhana.com](https://rinkitadhana.com) | Profile photo glitch, Experience boxes with a double border, dropdown click sound, "View All" button, newsletter form, speaker button, search box sound |
| [ramx.in](https://ramx.in) | Blog tags, date and "Read more", footer (Navigate, Connect, copyright, last updated), how search works |
| Medium | Blog row shape: text on the left, image on the right |
| [Kibo UI](https://www.kibo-ui.com/components/contribution-graph) | GitHub contribution graph |

We copy the look, not everything. The usual changes are solid lines instead of dashed ones, and no striped or dotted backgrounds.

## Page order

`app/page.tsx`: Hero (profile, introduction, info), GitHub graph, Skills, Experience, Projects, Blog, Newsletter.
`app/layout.tsx`: theme, pinch limit, 780px column, empty space with a double line (mirrors the end of the footer), header, page, footer, scroll-to-top button.

## Shared patterns

### Layout lines

- Every full-width line is a **border** in the `--line` colour (`border-t border-line` and similar). Use `FullWidthLine`, exported from `components/sections/projects/index.tsx`, and position it with `top-0` or `bottom-0` inside a `relative` parent.
- Do not switch to 1px-high strips (`h-px` with a background), which is what chanhdai uses. At 150% display scaling they come out as a mix of 1px and 2px. Borders all round to the same thickness.
- A **double line** is a line, a 16px gap (`mt-4`), then another line.
- `overflow-x-clip` in `app/layout.tsx` cuts the lines at the window edge, so there is no sideways scrollbar.
- If lines look thick, check the zoom first. At 25% browser zoom plus a touchpad pinch, chanhdai's lines get just as thick. Ctrl+0 fixes it.

### Double-border boxes

Used for the Experience icons, "View All" and the newsletter. Outer border with a 10px radius, a 2px gap, inner border with an 8px radius. Colours are `#d1d1d1` in light mode and `#313131` in dark mode. The gap is `border-2 border-transparent`, not padding, so it stays even on all sides at every zoom.

### Images

Covers use `unoptimized` with one full-size file, because the resized copies looked blurry when zoomed. Images are black and white, and turn to colour on hover.

## Sections

**Experience** (`components/sections/experience/`)
- One entry, Nexvia Technologies, with four formal bullets. Keep it formal, with no internal project details.
- The Nexvia logo is black in light mode and white in dark mode.
- The dropdown sound is generated in `toggle-sound.ts`; there is no audio file. It wakes the speakers on hover, because a sleeping speaker used to swallow the click.

**Projects** (`components/sections/projects/`)
- ClinikOS, FreightLink and Lulu-TV. Square covers. None has a link yet; add `href` to a project to make its card clickable.
- The cover hover keeps `will-change-[filter,scale]`. It softens the image slightly at some zoom levels. Smooth hover was chosen over perfect sharpness, so leave it.

**Blog** (`components/sections/blog/`)
- Three posts in the `posts` array. The doorbell post is real. The library and hourglass posts are placeholders, text and images included.
- Tags sit under the description, the date is at the bottom left and "Read more" at the bottom right. The image changes colour on hover but does not move.
- Setting `href` on a post makes the whole row a link.

**Skills** (`components/sections/skills/`)
- `brand-icons.ts` holds the logos that `react-icons` lacks or that needed replacing.

**Newsletter** (`components/sections/newsletter/`)
- Curved boxes, no shaded background, and no highlight when the email box is focused.
- The form sends nothing. A valid email shows "Sign-ups are not open yet.", lined up with the text inside the box.

**Footer** (`components/layout/footer.tsx`)
- Starts with a double line and has no main heading. Navigate and Connect, then the copyright and last updated date with a double line above and below, then a plain empty space.
- The last updated date is the day of the last build in India time, set as `LAST_UPDATED` in `next.config.ts`.

**Search box** (`components/layout/search-dialog.tsx`)
- Looks like chanhdai's command menu, but with curved corners, a visible scrollbar, and a bottom bar with "Search across my portfolio" on the left and an ESC button on the right. No logo and no "Go to page".
- Works like ramx's: results grouped under their page with matches highlighted, the last query still there on reopening, and a "Last searched" item when the box is empty (saved in the browser as `last-search`).
- `lib/search-entries.ts` builds what can be found from the same data the sections show, so new posts, projects and skills appear by themselves. The introduction text is not searchable.
- Opening it plays a short tick modelled on rinkit's, generated in `toggle-sound.ts`. Closing is silent, like rinkit's.
- "GitHub activity" stops with the graph mid-screen. The graph is short, so at the top of the screen it looked like the link led to Skills.
- `search-links.ts` holds the links shown while the box is empty. Rows are an icon and text only, without chanhdai's `G H` style shortcuts.
- X, LinkedIn, Discord and Resume are left out until their links work.

**Speaker button** (`components/layout/header/sound-toggle.tsx`)
- Has a line on both sides and does not move when pressed.
- Mutes every sound on the site. The choice is saved in the browser as `sound-muted`. Any new sound must check `isSoundMuted()` from `lib/sound-preference.ts` first.

**Other layout parts** (`components/layout/`)
- `scroll-to-top.tsx`: appears after 400px, faint while scrolling down, solid when scrolling up. Jumps instantly, like chanhdai's, but has curved corners.
- `limit-pinch-zoom.tsx`: a touchpad pinch can zoom in and back out, but not below normal size. Ctrl +/- and phone pinching are untouched.

## Still to do

- [ ] Real X, LinkedIn and Discord links in `components/layout/footer.tsx`. They still say `YOUR_USERNAME` or `YOUR_ID`.
- [ ] The same three links, plus GitHub, in `components/sections/introduction/social-links.tsx`.
- [ ] `public/resume.pdf` does not exist, so the Resume button is broken.
- [ ] Connect the newsletter form to an email service. None has been chosen.
- [ ] Blog page and post pages, then link "View All" and "Read more".
- [ ] Replace the two placeholder posts.
- [ ] Project links.
- [ ] Add X, LinkedIn, Discord and Resume to `components/layout/search-links.ts` once they work.
- [ ] The visitor count in `components/sections/hero/profile.tsx` is a fixed "4.5k", not a real count.

Offered but not decided: smooth scroll for the scroll-to-top button, colour covers on phones (they have no hover), a MySQL dolphin icon, brand colours on the Experience icons, removing the grey behind blog tags.

## Known issues

- `npx eslint .` reports 4 older errors: `theme-toggle.tsx` and three apostrophes in `introduction/index.tsx`. The build still passes.
- Everything was tested in desktop Chrome, with phone sizes simulated. Not tested: real phones, a real touchpad, Safari, Firefox, Edge, or Chrome's autofill colour in the newsletter box.
