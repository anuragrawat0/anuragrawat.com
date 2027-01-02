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
| [chanhdai.com](https://chanhdai.com) ([source](https://github.com/ncdai/chanhdai.com), MIT) | Thin full-width layout lines and their colour, square project covers, blog rows based on his Education section, thin scrollbar, scroll-to-top button, look of the search box, fixed navbar, copy sound |
| [rinkitadhana.com](https://rinkitadhana.com) | Profile photo glitch, Experience boxes with a double border, dropdown click sound, "View All" button, newsletter form, speaker button, search box sound |
| [ramx.in](https://ramx.in) | Blog tags, date and "Read more", footer (Navigate, Connect, copyright, last updated), how search works, resume page, projects page, blog page filters |
| Medium | Blog row shape: text on the left, image on the right |
| [Kibo UI](https://www.kibo-ui.com/components/contribution-graph) | GitHub contribution graph |

We copy the look, not everything. The usual changes are solid lines instead of dashed ones, and no striped or dotted backgrounds.

## Page order

`app/page.tsx`: Hero (profile, introduction, info), GitHub graph, Skills, Experience, Projects, Blog, Newsletter.
`app/layout.tsx`: theme, pinch limit, 780px column, empty space (the navbar's own top line closes it, so one line, not a double), header, page, footer, scroll-to-top button.

## Shared patterns

### Layout lines

- Only the lines above and below a heading, and the one that ends a section, cross the whole window (`FullWidthLine`). Lines between rows, cards or posts stay inside the column, like in Skills (`SectionLine`, same file).
- Every full-width line is a **border** in the `--line` colour (`border-t border-line` and similar). Use `FullWidthLine`, exported from `components/sections/projects/index.tsx`, and position it with `top-0` or `bottom-0` inside a `relative` parent.
- Do not switch to 1px-high strips (`h-px` with a background), which is what chanhdai uses. At 150% display scaling they come out as a mix of 1px and 2px. Borders all round to the same thickness.
- A **double line** is a line, a 16px gap (`mt-4`), then another line.
- `overflow-x-clip` in `app/layout.tsx` cuts the lines at the window edge, so there is no sideways scrollbar.
- If lines look thick, check the zoom first. At 25% browser zoom plus a touchpad pinch, chanhdai's lines get just as thick. Ctrl+0 fixes it.

### Double-border boxes

Used for the Experience logo, "View All", the newsletter, and the Resume and Download buttons (`components/ui/solid-button.tsx`, same colours as Subscribe, only the colour changes on hover). Outer border with a 10px radius, a 2px gap, inner border with an 8px radius. Colours are `#d1d1d1` in light mode and `#313131` in dark mode, except the Nexvia logo, where both borders are bolder: 2px and `#b0b0b0` (`#4a4a4a` in dark mode). The gap is `border-2 border-transparent`, not padding, so it stays even on all sides at every zoom.

### Images

Covers use `unoptimized` with one full-size file, because the resized copies looked blurry when zoomed. Images are black and white, and turn to colour on hover. Phones have no hover, so there the covers and the project icons are always in colour (`touch:` in `globals.css`).

## Sections

**Experience** (`components/sections/experience/`)
- Laid out like an open entry on rinkit: logo, company and role on the left, dates over location on the right, light grey hover on the header when open, and on the whole entry when closed (a click anywhere on it opens it). No "Looking for my next opportunity" row.
- Technologies are chanhdai's small text boxes with curved corners, plus an icon and a link to the official site, on the page background with no light grey, like the blog tags, always at the bottom, under the bullets when open. A line joins the logo to them.
- One entry, Nexvia Technologies, with five formal bullets. Keep it formal, with no internal project details.
- The Nexvia logo is black in light mode and white in dark mode.
- The dropdown sound is generated in `toggle-sound.ts`; there is no audio file. It wakes the speakers on hover, because a sleeping speaker used to swallow the click.

**Projects** (`components/sections/projects/`)
- ClinikOS, FreightLink and Lulu-TV. Square covers. A card opens the project's own page.
- The cover hover keeps `will-change-[filter,scale]`. It softens the image slightly at some zoom levels. Smooth hover was chosen over perfect sharpness, so leave it.

- "Show All" under the section opens `/projects`. It shares `components/ui/view-all.tsx` with the blog's "View All".
- The home page shows the first four projects.

**Project pages** (`app/projects/[slug]/page.tsx`)
- One page per item in the `projects` array, opened by clicking its card or from the search box. Based on rinkit's: a back row, the cover in a double-border box (in colour), GitHub and Website, then the name, live dot, year and icons as on the card, and four points.
- Previous and Next boxes at the end, like ramx's but without the loop: the first project only has Next and the last only has Previous. They follow the order of the `projects` array. They sit between two full-width lines and have the bolder 2px border of the Nexvia logo.
- No "Launch", no tags and no "Stack used" section.
- GitHub and Website get a plain underline on hover, with no animation. A line that slides in looks thick and blurry while it moves on scaled displays.
- `source` and `website` are optional. Without one, its link is faded and cannot be clicked. The live dot shows when there is a `website`. Lulu-TV has no public repo.
- The points are the user's own text. `**` marks the bold parts.

**Projects page** (`app/projects/page.tsx`)
- Our lines, navbar and footer around ramx's content: the project cards, then "Mini Projects" rows that open to a description and a "Source code" button.
- Always six boxes (`BOXES`). The ones without a project stay empty; adding to the `projects` array fills them.
- `mini-projects.ts` holds the mini projects. They only link to the code on GitHub: nothing is rebuilt or hosted here. Left out: postman-clone (only the starter template) and prompta-cli (unfinished).
- No boxes on hover in these rows. Only "Source code" gets an underline, like the location and phone number.
- "Projects" in the navbar and footer opens this page. The search menu still goes to the section on the home page.
- The rows make the same open and close clicks as Experience, and can be found from the search box.

**Blog** (`components/sections/blog/`)
- Headed "Blogs", here and on the blog page. Ten posts in `posts.ts`. The home page shows the first three. The doorbell post is real. The other nine are placeholders, text and images included.
- Tags sit under the description, the view count and date are at the bottom left and "Read more" at the bottom right. The image changes colour on hover but does not move.
- A post can have up to four tags. Tags have a border and the page background, never the light grey, also while the row is hovered. A click opens the blog page filtered by that tag.
- Setting `href` on a post makes the whole row a link. The tags stay clickable on their own.
- The view counts are made-up numbers under 1,000, added at the user's request (`views` in `posts.ts`). They are not connected to anything.

**Blog page** (`app/blog/page.tsx`)
- Our lines, navbar and footer, ramx's tag filters with counts, and the same post rows as the home page.
- The filter lives in the address (`/blog?tag=backend`), so it can be shared and the back button works. Five tags show first, the rest behind "Show more". An unknown tag shows every post.
- "Blog" in the navbar and footer opens this page. The search menu still goes to the section on the home page.

**Skills** (`components/sections/skills/`)
- `brand-icons.ts` holds the logos that `react-icons` lacks or that needed replacing.

**Newsletter** (`components/sections/newsletter/`)
- Curved boxes, no shaded background, and no highlight when the email box is focused.
- The form sends nothing. A valid email shows "Sign-ups are not open yet.", lined up with the text inside the box.

**Footer** (`components/layout/footer.tsx`)
- Starts with a single line, which is the last section's bottom line, and has no main heading. Navigate and Connect, then the copyright and last updated date with a double line above and below, then a plain empty space.
- The last updated date is the day of the last build in India time, set as `LAST_UPDATED` in `next.config.ts`.

**Navbar** (`components/layout/header/index.tsx`)
- Fixed at the top while scrolling, like chanhdai's: solid background across the whole window, no blur.
- It is 60px tall (`h-15`). `scroll-padding-top` in `globals.css` uses the same height, so section links stop below it. Change both together.
- The footer's Navigate links work the same: both use `components/layout/navigation-link.tsx`. A link opens its own page, or the section on the home page when it has none (Work).
- `lib/scroll-to-link.ts` makes a link scroll even when its address is already the current one. Next.js does nothing in that case. It also takes "Home" to the top after "Work", where Next.js stays at the section.

**Profile** (`components/sections/hero/profile-switch.tsx`)
- Pictures must be square: the old ones were tall photos squeezed into a square.
- `profile-square.webp` is `profile.jpg` cropped to a square with the face in the middle, in full colour. A line-art sketch was tried and rejected: keep the real photo.
- `profile-alt-bw.webp` is `profile-alt.jpg` cropped to a square, in high-contrast black and white like rinkit's Gruz.
- The switch button shows a hat and glasses for nocturdev, because rinkit's half circle is the same as our dark mode icon.

**Resume page** (`app/resume/page.tsx`)
- Opens in the same tab from the Resume button. Like ramx's, but the PDF is `public/resume.pdf`, not Google Drive. Same lines, navbar and footer as the home page.
- No line between the Download row and the resume box. The text and the button line up with the edges of the white sheet, not the dark box.
- `resume-viewer.tsx` shows the resume as a picture on every device, inside a dark box like ramx's: "Page 1 / 1", zoom out, whole page or full width (zooms to 2x on phones, where the whole page already fits), zoom in, and an open in new tab button that opens the PDF. No added package.
- The links on the picture are placed by hand over the text. **When the resume changes, replace `public/resume.pdf` and `public/images/resume.webp` (2550x3300), and check `links` and `PAGES` in `resume-viewer.tsx`.**

**Info** (`components/sections/info/`)
- Copying the phone number plays two soft glass notes matched to chanhdai's copy sound. Generated in `toggle-sound.ts` like the others, so there is no audio file or added package.

**Social links**
- They and "Send an email" are grey like the skill badges and turn dark on hover, with their own light grey background.
- The same links are in three places: `components/layout/footer.tsx`, `components/sections/introduction/social-links.tsx` and `components/layout/search-links.ts`.

**Search box** (`components/layout/search-dialog.tsx`)
- Looks like chanhdai's command menu, but with curved corners, a visible scrollbar, and a bottom bar with "Search across my portfolio" on the left and an ESC button on the right. No logo and no "Go to page".
- Works like ramx's: results grouped under their page with matches highlighted, the last query still there on reopening, and a "Last searched" item when the box is empty (saved in the browser as `last-search`).
- Choosing a result scrolls to the exact words and lights them up for 5 seconds in the search box's yellow (`lib/show-on-page.ts`). Closed rows and icon badges open by themselves through `useSearchReveal`: use it for anything new that hides searchable text. Menu links only open their page.
- `lib/search-entries.ts` builds what can be found from the same data the sections show, so new posts, projects and skills appear by themselves. The introduction text is not searchable.
- Opening it plays a short tick modelled on rinkit's, generated in `toggle-sound.ts`. Closing is silent, like rinkit's.
- "GitHub activity" stops with the graph mid-screen. The graph is short, so at the top of the screen it looked like the link led to Skills.
- `search-links.ts` holds the links shown while the box is empty. Rows are an icon and text only, without chanhdai's `G H` style shortcuts.

**Speaker button** (`components/layout/header/sound-toggle.tsx`)
- Has a line on both sides and does not move when pressed.
- Mutes every sound on the site. The choice is saved in the browser as `sound-muted`. Any new sound must check `isSoundMuted()` from `lib/sound-preference.ts` first.

**Other layout parts** (`components/layout/`)
- `scroll-to-top.tsx`: appears after 400px, faint while scrolling down, solid when scrolling up. Jumps instantly, like chanhdai's, but has curved corners and a bolder 2px border.
- `limit-pinch-zoom.tsx`: a touchpad pinch can zoom in and back out, but not below normal size. Ctrl +/- and phone pinching are untouched.

## Still to do

- [ ] Connect the newsletter form to an email service. None has been chosen.
- [ ] Post pages, then link "Read more" by setting `href` on each post.
- [ ] Replace the nine placeholder posts.
- [ ] Real view counts on posts, in place of the made-up ones. GoatCounter can count each post once the site is deployed and the posts have pages.
- [ ] Websites for ClinikOS and FreightLink once they are deployed, and three more projects for the empty boxes on `/projects`.
- [ ] The visitor count in `components/sections/hero/profile.tsx` is a fixed "4.5k", not a real count. Connect GoatCounter once the site is deployed: it needs the live address, and the site code from the account.

Offered but not decided: smooth scroll for the scroll-to-top button, a MySQL dolphin icon.

## Known issues

- `npx eslint .` reports 4 older errors: `theme-toggle.tsx` and three apostrophes in `introduction/index.tsx`. The build still passes.
- Everything was tested in desktop Chrome, with phone sizes simulated. Not tested: real phones, a real touchpad, Safari, Firefox, Edge, or Chrome's autofill colour in the newsletter box.
