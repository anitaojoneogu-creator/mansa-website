# Mansa design system

Read this before building or changing any page. The values live in [styles/tokens.css](styles/tokens.css); this file says what they are for and why.

**Where a rule comes from** is marked at the end of it:

- **Mansa**: asked for by the Mansa team after the exports. These win over everything else.
- **Figma**: taken from `MansaUIUX Website.zip` (93 page exports), `Group 1.png` (component sheet) or `Mansa Foundations.png`, all received 15 Dec 2026.
- **Skill**: from the installed skills in `.claude/skills` (Emil Kowalski's design engineering skills, Google Chrome's Modern Web Guidance).
- **Proposed**: chosen while building, not yet confirmed by the Mansa team. Change these freely.

The newest export wins over this file. When they disagree, follow the export and update this file in the same change. The homepage has the words and the order of the frame **Homepage B**. Its look was changed on 16 Dec 2026 to match the inner pages: see "Homepage". The earlier homepage exports from 4 Dec are out of date.

## Principles

1. **African languages come first.** If a word in Yoruba, Igbo, Hausa or Twi looks wrong, the page is broken, however good the rest looks. *Proposed*
2. **Show the product working.** Product screens look like Mansa's real app and play like someone is using it. Never show a still mock-up. *Mansa*
3. **Only claim what we can back up.** Every number, customer, quote and comparison lives in [content/unverified.ts](content/unverified.ts) until someone at Mansa confirms it. *Proposed*
4. **Quiet by default.** Warm paper, large light type, one maroon action. *Figma*
5. **One idea at a time, on a real place.** A wide photo, a few large words and one working screen, then room to breathe. Not many small boxes. *Mansa*

## Color

| Token | Value | Use it for |
| --- | --- | --- |
| `--bg-offwhite` | `#fbf8f2` | Page background, inputs, light buttons |
| `--surface` | `#ffffff` | Cards, menus, product screens |
| `--bg-cream` | `#f6f1e7` | Alternating sections, icon tiles, chat bubbles |
| `--bg-cream-dark` | `#ede6d6` | Footer, chips, tags |
| `--bg-espresso` | `#1c130e` | Dark cards and phone frames |
| `--bg-espresso-light` | `#2a1c13` | The education and agriculture panel |
| `--ink` | `#24170f` | Headings and main text |
| `--ink-muted` | `#6b5c4e` | Supporting text, the lightest text allowed on light backgrounds |
| `--maroon` | `#7a2a1d` | The main action and the selected state |
| `--maroon-dark` | `#5c1f15` | Main action on hover |
| `--onbrand` | `#fbf8f2` | Text on maroon, espresso and green |
| `--on-dark-muted` | off-white at 72% | Supporting text on dark |
| `--gold` | `#e8b15c` | Labels and focus rings on dark backgrounds |
| `--terracotta` | `#c2571f` | Charts, very large numbers, the dot in Language mixing labels |
| `--clay` | `#8b2e15` | Small warm labels on light backgrounds |
| `--line` / `--line-strong` | `#e6ddcc` / `#b5aa9c` | Card borders / input borders |
| `--glow-gold`, `--glow-rose` | see tokens | Soft glows in the Language mixing cards |
| `--sky`, `--sun`, `--hill`, `--hill-dark` | see tokens | The drawn scene in Built with Mansa only |
| `--app-*`, `--tint-*` | see tokens | Product screens only. They copy the real app, so don't use them on the page around it |

- **Never write a hex value outside `styles/tokens.css`.** Why: one edit there has to change the whole site. Checked by `npm run check:design`. *Proposed*
- **Maroon fill means "act" or "selected".** Why: if everything is maroon, nothing stands out. Maroon is also used for large figures and icons, and for the customer's side of a chat. *Figma*
- **Terracotta and gold are never used for small text on light backgrounds.** Why: both are too faint to read there. Use `--clay` or `--maroon`. *Proposed*
- **Text needs 4.5:1 contrast, or 3:1 from 24px up.** The export uses some lighter greys; the site uses `--ink-muted` instead. *Skill*

## Typography

| Style | Size, phone to desktop | Weight | Where |
| --- | --- | --- | --- |
| Display | 42 to 83px | 300 | The homepage `h1`, and the list of products near its end |
| H2 large | 34 to 54px | 300 | Homepage sections |
| H2 | 32 to 48px | 300 | Closing bands, contact |
| H2 small | 30 to 44px | 300 | Sections on inner pages, benchmarks |
| H3 | 24 to 30px | 300 | Card titles |
| Lead | 17 to 19px | 300 | The line under a title |
| Base | 16px | 300 to 400 | Body text and card text |
| Small | 14px | 300 to 400 | Captions and notes only, never the main words of a card |
| Page title | 38 to 60px (`--text-h1`) | 300 | The `h1` on every page but the homepage |
| Mono | 11 to 13px, capitals | 400 | The short label above a title, breadcrumbs, dates, step numbers, and all code |
| Giant numbers | 48 to 88px | 200 | 74+, 100B+, 98% |

- **Titles are light, never bold.** Size gives them their weight. On dark backgrounds go one step heavier, because light type looks thinner there. *Figma, with the step Proposed*
- **Sora is for all interface text and English.** *Figma*
- **Any phrase in an African language goes through the `Phrase` component,** which adds the `.african` class and the `lang` attribute. Why: Sora has no ẹ, ọ, ṣ, ụ, ị, ɛ, ɔ, ɓ, ɗ or ƙ, so the browser swaps in a random font partway through a word. Montserrat has them all and is the typeface in the Mansa logo. `lang` lets screen readers say it properly. *Proposed*
- **Ethiopic and Arabic scripts need their own fonts.** The hero shows one line of Amharic in whatever font the device has. Choose a font before adding more. *Proposed*
- **Mono is `--font-mono`.** It is for labels and code, never for sentences. It is the one label style on the whole site: maroon on light, gold on dark. *Mansa*
- **Sizes are in `rem`, never `px`.** Why: text must grow when someone raises their phone's text size. *Skill*
- **Numbers that change use `tabular-nums`,** so they don't jitter. *Skill*

## Spacing and layout

- Content is 1200px wide. The header is 1344px (`--wide`), and so is anything that should line up with the logo: breadcrumbs, wide product screens, the blog. *Figma*
- **In a row of cards, pictures are the same height and the links at the foot are level.** Why: one uneven card makes the whole row look wrong. *Mansa*
- Sections have 72 to 104px above and below (`--section`). Side margins are 20 to 48px (`--gutter`). *Figma for desktop, Proposed for phones*
- Corner radius: 12px small cells, 16px inner panels, 28px cards (`--r-lg`), 36px large containers (`--r-xl`), fully round for buttons, chips and tags. A shape inside another has the smaller radius. *Figma*
- Breakpoints. Homepage, header and footer, in [styles/layout.css](styles/layout.css): 78rem (footer stacks), 70rem (menu button), 68rem (tablet, one column), 48rem (phone). Every other stylesheet: 62rem (tablet) and 47.9375rem (phone), at the end of the file. *Proposed: the exports have no phone or tablet frames*
- The page never scrolls sideways from 320px up. Rows of tabs scroll inside themselves. *Skill*
- Anything tappable is at least 24px, and main actions are at least 44px. *Skill*

## Surfaces

- Cards are white with a 1px `--line` border and no shadow at rest. *Figma*
- **Every card answers the pointer, a little.** There are three kinds, listed in [styles/interaction.css](styles/interaction.css). Add a new card to one of them: *Mansa*
  1. Most cards lift 4px, with a soft shadow (`--lifted`) and a clearer edge.
  2. Cards that clip a photo grow by 1.2% from their bottom edge.
  3. Panels you read or use only get a clearer edge.
- Only things that float get `--shadow`: the hero demo, an open menu, product screens, phones, the contact form and the greeting cards on the Mansa Chat page. *Figma*
- **Don't put a box inside a box.** Inside a card or panel, separate things with a line or with space. *Mansa*

## Homepage

It used to look unlike the rest of the site: small bordered cards on cream, drawn hills, half of its text at 14px or less. It now uses what works on the inner pages and on Perplexity's site, apart from the two sections below that kept their first look. The words and their order stayed. *Mansa*

- **The hero is a wide photo.** The title sits on the sky, and the product panel rests on the photo's lower edge. The film stays in the left half of that panel.
- **Light and dark take turns.** Never two dark sections in a row.
- **Language mixing and Built with Mansa keep their first look.** Language mixing: cream cards, the giant 74+ and the maroon research band. Built with Mansa: light product tabs, and the phone in front of drawn hills where the sun comes up as you scroll. Both keep the dotted label, the only places it stays. The Mansa team preferred them to the photo versions (17 Dec 2026). Ask before restyling either.
- **The Mansa API and "Every way to work in African languages" sections keep their first look too**: the API card with the sand "Start building" panel and the highlights list, and the six products joined by a line that lights up one by one (17 Dec 2026). The homepage Benchmarks section is brief: one chart and "See more" to the Leaderboard, which shows every test.
- **The logo strip shows real logos only**, at one height, in their own colours, from `LOGOS` in `content/unverified.ts`. On a dark section each logo sits on a light tile. *Mansa*
- **The product names are one large list.** The name in the middle of the screen is lit and the others wait, as in "What we do" on Perplexity's homepage.
- We borrow the way they lay things out. Never their typeface, pictures or colours.

## Page sections

Every page except the homepage is a `Page` object: a title, a description, breadcrumbs and a list of sections. `PageView` in [components/Sections.tsx](components/Sections.tsx) draws it. Try these kinds before building anything new. They are typed and explained in [content/types.ts](content/types.ts).

| Kind | What it draws |
| --- | --- |
| `hero` | Page title. Plain, on a photo, or beside a product screen |
| `logos` | The row of customer names |
| `features` | A grid of short points. Looks: `plain`, `card`, `rule`, `numbered` |
| `media` | Cards with a product screen on a photo |
| `alternate`, `split` | Text beside a screen, or beside a numbered list |
| `list`, `tiles` | Ruled rows, and letter tiles |
| `tabs`, `sidetabs` | Screens you switch between |
| `examples` | A prompt and what Mansa did with it |
| `faq` | Questions that open. Can be grouped in tabs |
| `cta` | The closing band, on a photo or a glow |
| `custom` | A part only this page has, passed to `PageView` by name |

A `media`, `split` or `tabs` section can also be `told` by scrolling. See "Scroll stories".

- **`tone` sets the background:** `paper`, `cream`, `sand` or `dark`. Text, lines and focus rings follow it by themselves. Two sections of the same tone share one gap. *Proposed*
- **A page that opens on a dark photo can also have a dark header.** Add its address to `DARK_HEADER` in [content/site.ts](content/site.ts). Follow the export. *Figma*
- **Each page ends on its own large footer words,** from `FOOTER_WORDS` in the same file. *Figma*

### Where each group of pages lives

| Pages | Words | Parts | Styles |
| --- | --- | --- | --- |
| Products (10) | `content/pages/products.ts` and others in that folder | `ProductParts.tsx` | `products.css` |
| Capabilities (4) | `content/pages/capabilities.ts` | none | `sections.css` |
| Enterprise (6), pricing (3) | `content/pages/enterprise.ts`, `pricing.ts` | `EnterpriseParts.tsx`, `Pricing.tsx` | `business.css` |
| Resources indexes (9) | `content/pages/resources.ts` | `Resources.tsx`, `Ranking.tsx` | `resources.css` |
| Blog, guides, news | `content/articles.ts` | `Article.tsx` | `pages.css` |
| Tutorials, events | `content/videos.ts` | `Videos.tsx` | `pages.css` |
| Customer stories | `content/stories.ts` | `Story.tsx` | `pages.css` |
| Industries, use cases | `content/industries.ts`, `content/use-cases.ts` | `Industry.tsx`, `UseCase.tsx` | `pages.css` |

To add a post, a guide, a video, a story, an industry or a use case, add an entry to its content file. The page, its address and its place in the lists follow.

## Components

| Component | File | Notes |
| --- | --- | --- |
| Button | [components/ui.tsx](components/ui.tsx) `ButtonLink` | `primary`, `outline`, `light`, `ghost`; `quiet` for dark backgrounds. Sizes `sm` 34px, `md` 44px, `lg` 50px |
| Chip | `components/ui.tsx` `Chip` | Maroon bar and short text. Used for status, not as a button |
| Eyebrow | `components/ui.tsx` `Eyebrow` | The mono label above a title |
| Language tag | `.tag`, `.tag.on` in [styles/components.css](styles/components.css) | Outlined in ink, solid maroon when active |
| Icon | `components/ui.tsx` `Icon` | One drawn set. Never emoji or text arrows, which change between devices |
| Waveform | `components/ui.tsx` `Wave` | Decorative, hidden from screen readers. `live` makes it move |
| Title that arrives word by word | `components/ui.tsx` `Words` | The homepage title only |
| Tabs | [components/Tabs.tsx](components/Tabs.tsx) | Every "pick one, see it" control. Add `panelProps` to what it changes |
| Hero film | [components/Hero.tsx](components/Hero.tsx), [components/Film.tsx](components/Film.tsx) | The Mansa film, on the left of the hero. Words and times are in [content/film.ts](content/film.ts) |
| Product screen | [components/Screen.tsx](components/Screen.tsx) | The Mansa app. Draws any list of blocks from `content/products.ts` or `content/screens.ts` |
| Playback | [components/Play.tsx](components/Play.tsx) | Wraps a screen and plays it. `loop` repeats and adds a pause button; without it, the screen plays once and again on hover |
| Scroll story | [components/Stories.tsx](components/Stories.tsx), [components/Stage.tsx](components/Stage.tsx) | One for each product page. `Stage` pins a section and says which step is showing |
| App window | [components/AppWindow.tsx](components/AppWindow.tsx) | The app at desktop size, with its side menu. `PlayWindow` plays it |
| Menus | [components/SiteHeader.tsx](components/SiteHeader.tsx) | Links come from `MENUS` in [content/site.ts](content/site.ts) |
| Photo with a screen | `Screen.tsx` `Scene`, `Poster` | `Scene` is a product screen on a photo. `Poster` is the still for a video |
| List with filters | [components/Filter.tsx](components/Filter.tsx) | Topic buttons and a search box. The topic is in the address, so `?topic=developers` can be linked to |
| Form | [components/MailForm.tsx](components/MailForm.tsx) | Every form on the site. Fields are described with `Field` from `components/fields.ts` |
| Chart | [components/Benchmarks.tsx](components/Benchmarks.tsx) | Always with a legend, axis labels and the full table |

- **Tabs take one Tab stop, and the arrow keys move between them.** On narrow screens they scroll; they don't wrap. *Skill*
- **Open and closed states are styled by component**, as in `.industries [data-open="true"] button`. Never write `[data-open="true"] button` alone. Why: that once hid every button in the phone menu. *Proposed*
- **If opening something hides the button that opened it, move focus to what opened.** *Skill*
- **Form errors** show when someone leaves a field, clear as soon as it's right, and on submit focus goes to the first problem. Never mark an error by colour alone. *Skill*
- **Never hide an action behind hover.** Phones have no hover. *Skill*
- **In charts, each company keeps its colour in every chart.** Mansa is always maroon. Never use two vertical scales. *Skill*

## Product screens

The real app sets the look. Copy it from the pictures on mymansa.ai's product pages or from the film, never from imagination. *Mansa*

| Block | What it is in the app |
| --- | --- |
| `bubble` | Chat. Messages from the person are dark bubbles; Mansa's answers are plain text under "Thoughts", with the row of tools |
| `cards` | Two cards, one above the other: Mansa Translate, Mansa Transcribe, Mansa TTS, Mansa Interpret. `next` adds a second turn |
| `face` | Mansa Interpret between two people. The far half is upside down, for the person opposite |
| `check`, `task`, `table`, `file`, `tags` | Work that Mansa Agent does and shows |

- **A screen works out its own timing** from the length of its words, in `cues()` and `secondsOf()` in `Screen.tsx`. Never type a duration into a page.
- **Text arrives the way it does in the app:** what someone types appears letter by letter in the message box; what Mansa writes streams in line by line.
- **A screen inside a link or a card is a picture.** It plays once, can't be focused, and replays on hover.
- **A screen taller than its frame keeps its top and runs out at the bottom.** Its title bar always shows. If much is missing, change the frame with `--ratio`.
- **Keep the pause button clear of the words.** If the corner is taken, let it sit on the edge.

## The film

- The hero plays a silent 41 second portrait cut of the film's five conversations. The burned-in captions are cropped out, because the panel would cut them in half; the right side shows the words instead, as real text. *Mansa asked for the film here; the cut is Proposed*
- "Watch with sound" opens the whole film, 1 minute 25 seconds, uncropped.

| File in `public/video` | Size | Who gets it |
| --- | --- | --- |
| `mansa-film-hero-av1.mp4` | 13.5 MB, 1056 × 1272 | The hero on most computers |
| `mansa-film-hero.mp4` | 23 MB, 1056 × 1272 | The hero where AV1 isn't supported |
| `mansa-film-hero-small.mp4` | 11 MB, 704 × 848 | The hero on phones |
| `mansa-film.mp4` | 65 MB, 1920 × 1080 | The whole film. This is the original file |
| `mansa-film-light.mp4` | 28.5 MB, 1920 × 1080 | The whole film on phones and for people who save data |

- The cut is 1056 wide because the panel is up to 620px wide and most screens show two dots for each pixel. It is lightly sharpened. The original is 1080p, so a tight crop can't show more detail than that.
- If the film is edited, make the cut again from the original, never from another copy, and update the times in `content/film.ts`.
- Nothing downloads until the hero is on screen, and nothing plays by itself for people who save data or turn off motion.

## Photos

The photos came in `mansa-site-images` (412 exports, 16 Dec 2026). The site uses the clean photos from it, in `public/img`: `photo-<name>.webp` behind titles and product screens, `thumb-<name>.webp` in lists. The names are the `Photo` type in [content/types.ts](content/types.ts).

- **Never use an export with an app card or words baked into it.** Put the clean photo behind a live `Screen` instead. Why: product screens have to play, and words in a picture can't be read by screen readers or grow on a phone. The pack's README says the opposite; this wins. *Mansa*
- **Heroes and closing bands use the photo the pack gives that page.** *Figma*
- **Words on a photo need shade behind them.** `sections.css` adds it to heroes and closing bands. Use `--onbrand` for small text there, not `--on-dark-muted`. Check 4.5:1 against the brightest part of the photo. *Skill*
- `photo-portrait` is a still from the film at 2.8 seconds, because the pack only has it with words on top. `photo-evening` stands in for a photo that the pack only has with a card on it.
- **No glass balls.** `photo-savanna` and `photo-meadow` are cropped from the pack's orb and lantern photos so the glass ball and the glowing globe aren't in them, and the marbles photo is out of use (17 Dec 2026). They have new names so browsers can't show a saved copy of the old ones. The photos were made again then with light sharpening at quality 86, and the site asks for quality 90.
- **Most pack photos hold about 1,300 to 1,440 pixels of real detail**, though the files are 2,880 wide: they were enlarged before export. On a sharp laptop screen a full-width photo is stretched about twice over, and no setting fixes that. Ask the team for the original, full-size photos.
- **A photo is never stretched past its own size.** Files are 2560px wide (evening 2880, dusk 2080), so they stay sharp on laptops that show 1.5 dots for each pixel. Always make them again from the originals in the pack, never from the files here.
- **`pottery`, `gourds` and `hands` are for small cards only.** The pack has them at 776px, so they blur in a hero, a cover, a video still or a wide tab. Ask for larger ones.
- **No blurred photos, not even as decoration,** and don't use `grass` as a main picture: its background is out of focus. Why: people read both as a mistake. *Mansa*

## Motion

| What | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(.23, 1, .32, 1)`, for anything appearing, leaving or being pressed |
| `--ease-in-out` | `cubic-bezier(.77, 0, .175, 1)`, for things resizing or moving on screen |
| `--ease-sway` | `cubic-bezier(.37, 0, .63, 1)`, only for things that float back and forth |
| Press | 160ms, scale to 0.97 |
| Hover, and every other change of state | `--smooth` (280ms), `--ease-out` |
| Questions that open | 320ms |
| The film window | opens in 320ms, closes in 160ms |
| Menu | opens in 180ms, closes in 120ms |
| Swapping a tab's content | `--smooth` fade |
| The highlight behind tabs | 260ms slide, instant from the keyboard |
| Going from page to page | 180ms fade, the header stays |
| Industry panels | 480ms, width |
| Hero entrance | under 1s, once |

**Everything someone does gets a smooth ease-out answer.** One curve and one length for the whole site. *Mansa*

Answers to the pointer are in [styles/interaction.css](styles/interaction.css), motion from scrolling in [styles/motion.css](styles/motion.css), product screens in [styles/screens.css](styles/screens.css), the stories on product pages in [styles/stories.css](styles/stories.css), and the Mansa Agent page in [styles/agent.css](styles/agent.css).

### Scrolling

- **Sections move in layers.** Titles are far away and move least, pictures are near and move most, and photos drift inside their frames. The drift is 3% each way with a 1.07 zoom, no more, because zooming a photo softens it. Distances are set with `--depth`: 1.25 to 2.25rem on a desktop, .5rem on a phone. *Mansa*
- **Parts arrive as you reach them,** rising 32px. This follows the scroll position, so scrolling fast never leaves an empty page behind, and anything focused from the keyboard shows at once. *Mansa, limits from Skill*
- **Use `translate` for layers and `transform` for arrivals.** Why: they add up, so the two never fight over one property.
- **Scroll effects are CSS only** (`animation-timeline`). A browser without it shows the finished page. Never move the page itself or take over the scroll wheel. *Skill*
- **A photo that moves is larger than its frame, so the frame must clip it.** Why: otherwise the page scrolls sideways.
- **The Mansa Agent page tells its story by scrolling,** after Perplexity's Computer page: tools circle the title and gather into the mark, a line runs down the features, and the steps stay pinned while their picture changes. *Mansa*

### Scroll stories

Every product page has a story of its own. It comes from what the product does, so no two are the same. *Mansa*

| Page | Story |
| --- | --- |
| Products | Six jobs pass a title that stays still |
| Mansa Chat | Greetings float around the app, languages orbit the title, four lines fill with ink, then screens are dealt like cards |
| Mansa Agent | Tools gather, a line runs down, three steps change |
| Mansa Interpret | Two people come together and become one screen, then three places change behind it |
| Mansa Translate | Screens travel sideways, from text to API |
| Mansa Transcribe | A recording plays across the page as its uses light up, then four steps |
| Mansa TTS | Five voices take turns, word by word |
| Mansa Voice Agents | A call rings out, and the controls land around it |
| Plugins | Tools gather into Mansa |
| Mansa Nano | A desktop app shrinks into a phone |

- **Write the plain version first.** Phones, windows under 62rem wide or 38rem high, reduced motion and older browsers get it, and it must be complete.
- **One or two pinned sections on a page, at most.** Why: each one makes the page longer to get through.
- **Pinned sections are for product pages.** Articles, pricing and support pages are for reading.
- **Style only direct children, as in `.deck .wrap > ol > li`.** Why: product screens have lists of their own inside, and a loose selector breaks them.
- **The orbit on the Mansa Chat page** follows Perplexity's homepage: a faint ellipse, glass tiles that are larger at the front, and photos further away. Each tile shows a letter or word that gives its language away.

### Rules

- **Every animation needs a reason:** feedback, showing where something came from, or explaining the product. *Skill*
- **Interface motion stays under 300ms, and closing is faster than opening.** *Skill*
- **Animate only `transform`, `opacity` and colour.** The industry panels are the one exception: they change width and take longer, because the panels trading space is the point of the design. Don't copy it elsewhere. *Skill, exception Proposed*
- **Never `ease-in`, never `transition: all`, never scale from 0.** *Skill*
- **Opening or closing a menu from the keyboard is instant.** *Skill*
- **Anything that plays by itself has a pause button and stops off screen.** `Play` does both. For a set of tabs that moves on by itself, use [hooks/usePlayer.ts](hooks/usePlayer.ts). *Skill*
- **Nothing on the page may change height while something plays.** Keep room for the longest version. *Skill*
- **With reduced motion turned on, movement goes and fades stay.** Demos start finished and paused, and scroll effects are off. *Skill*
- **Hover styles sit inside `@media (hover: hover) and (pointer: fine)`.** Why: otherwise they stick after a tap. Checked by `npm run check:design`. *Skill*

## Copy

- Short, plain sentences in sentence case. Say what Mansa does, not how advanced it is. *Proposed*
- Buttons start with a verb: "Try Mansa", "Read the API docs". *Figma*
- A button only promises what happens. Don't write "Play with sound" until there is sound. *Proposed*
- **Product names:** Mansa Chat, Mansa Agent, Mansa Interpret, Mansa Translate, Mansa Transcribe, Mansa TTS, Mansa Voice Agents and Mansa Nano. Use the full name wherever a product is named: headings, buttons, menus, lists, FAQs, articles and search titles. *Mansa, 17 Dec 2026*
  - The short names in `short` in `content/products.ts` (Chat, Agent, Interpret, Translate, Transcribe, TTS, Voice Agents) are only for tight UI: the pill tabs, the app's side menu, and API endpoint names.
  - Verbs and plain capabilities are not names, so they stay as they are: "translate a document", "transcribe recordings", "speech recognition and text to speech".
  - "Mansa AI" is not a product name. It stays only where it means the company or the model: social handles, the leaderboard, the `mansa-ai` API model.
  - Page addresses keep their old slugs, such as `/products/mansa-ai` and `/products/text-to-speech`.
- The language count is `LANGUAGE_COUNT` in `content/site.ts`. Never type it into a page. Checked by `npm run check:design`. *Proposed*
- Scripted demos and the hero film carry an "Example" chip. *Proposed*
- Every African-language phrase is checked by a native speaker before it goes live. *Proposed*

## Adding a page from the Figma exports

1. Open the page's frame in `MansaUIUX Website.zip`. Every frame is 1440px wide.
2. List its sections and match each to a component above. Build something new only when nothing fits.
3. Put the words in `content/`, the structure in `components/` and the page in `app/`. Numbers, customers and quotes go in `content/unverified.ts`.
4. Describe the page as a `Page` object and draw it with `PageView`. Write custom parts only for what the sections above can't do.
5. Use tokens for every colour, radius and curve. If a value is missing, add it to `tokens.css` and to this file.
6. Give the page its own folder in `app/(site)/`, such as `app/(site)/products/interpret/page.tsx`. It replaces the "Coming soon" page at that address by itself.
7. Run `npm run check:design`, `npm run typecheck` and `npm run build`.
8. Compare with the export at 1440px, then check 1280px, 820px, 390px and 320px.
9. Test on a real phone. Tap feel, text zoom and the notch can't be checked in a desktop browser.

Frames that share a layout should share one template with separate content: industries (7), use cases (6), stories (6), blog posts (11), guides (7), tutorials (10), events (8), news (3).

## Waiting on confirmation

- Everything in [content/unverified.ts](content/unverified.ts): 74+, 100B+, 98%, 15+, the customers, the named quotes and results, and the comparison with GPT, Gemini and Claude.
- The letters on the orbit, in `AI.ring` in `content/pages/products.ts`: Ɗ, Ng’, Ụ, Na, Ɔ, Hl and Ṣ. A speaker of each language should agree with them.
- The three labels on the Mansa Nano page ("For phones", "For low bandwidth", "For quick everyday tasks") and its title. They come from a sentence in the export.
- Larger copies of four photos (see Photos), more photos of people, and audio.
- The film's phrases. They are copied from the screens in the film.
- Where the film should live. It's served with the site for now. The whole film is 65 MB, so a video host is better before launch.
- Where the contact form should send. Today it opens the visitor's email app.
- App Store, Google Play, LinkedIn and Instagram addresses.
- Phone and tablet frames, if the team has them.
- Prices, plan limits and every FAQ answer. The exports have the questions only, so the answers were written from facts elsewhere in the designs.
- Claims about privacy, admin controls, sign-on, audit logs and data retention on the Mansa Interpret and Enterprise pages.
- The leaderboard. The export has numbers for translation and for five languages of mixed speech. The other tests say "not published yet".
- The workshops on 15 and 22 January 2027. The export calls both a Thursday, but they are Fridays, so the pages leave the weekday out.
- Blog dates. The index and the posts disagree in the exports, so the date on the post is used.
- Tutorials and event recordings. None have an address yet, so their pages say so. Add `url` in `content/videos.ts` to turn on the button.
- Pages with no design: `/download/*`. They show "Coming soon".
- **The Developers menu links to the API docs** (platform.mymansa.ai/docs), not to pages of this site, apart from the developer blog and Community, which the docs don't have. *Mansa, 17 Dec 2026*
- The TechCabal article. The link goes to their homepage until we have its address.
