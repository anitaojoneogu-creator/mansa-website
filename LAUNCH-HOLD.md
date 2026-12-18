# On hold for launch

Everything below was on the site but is not accurate yet, so it is off the live site. Nothing was deleted: each item is still in the code and comes back with a small change.

Checked 18 December 2026 against Mansa's own docs (platform.mymansa.ai/docs) and app (chat.mymansa.ai).

## How the hold works

- **Customers, blog posts, event recordings and workshops** carry `hold: true` in their content file. Every list, card and link on the site leaves out held items. To bring one back, delete its `hold: true`.
- **Whole pages** are moved into `app/(site)/_on-hold/`. Next.js doesn't publish folders whose names start with `_`. To bring one back, move its folder back to the same place outside `_on-hold`.
- **Single lines** are swapped for a comment that says "on hold" and points here. Search the code for `on hold` to find them all.
- `onSite()` in `content/hold.ts` drops any link that points at a held page, so lists of links stay clean on their own.

## Forms

The contact, sales and newsletter forms send through Formspree (formspree.io), so nobody's email app opens. After sending, a form says "Subscribed" or thanks the visitor where it stands. Every footer has a newsletter box.

To switch them on, someone who can read info@africanlanguageslab.com does this once:

1. Sign up at formspree.io with info@africanlanguageslab.com, and confirm the email Formspree sends.
2. Create a form called **Enquiries**. Formspree emails each enquiry to that inbox.
3. Create a second form called **Newsletter**. Leave its email notifications on: each sign-up then arrives in info@ as an email. That inbox is the lasting record, because the free plan keeps submissions for only 30 days and can't export them.
4. In each form's **Settings**, turn off reCAPTCHA under "Spam protection". The site sends forms in the background, and it already has its own trap for spam bots.
5. In the project's **Settings**, set "Restrict to Domain" to `mymansa.ai`, so other sites can't use the forms.
6. Copy each form's address (like `https://formspree.io/f/abcdwxyz`) into `FORMS` in `content/site.ts`: Enquiries goes in `enquiry`, Newsletter in `list`.
7. Send one test of each from the live site.

Until an address is filled in, that form opens the visitor's email app, as before. The free plan takes 50 sends a month across both forms, and past that Formspree refuses them, so the form shows "That didn't go through" with the email address. Formspree's paid plans raise the limit and add export.

When Mansa picks an email tool for its newsletter (see "Newsletter list" below), the newsletter form can send straight to it instead.

## Newsletter list

Mansa already emails everyone who signs up on chat.mymansa.ai. Keep one list in one email tool rather than combining lists by hand: connect app sign-ups to it automatically, and add the website's newsletter sign-ups to it, tagged "website". The tool then handles unsubscribes and consent in one place.

## What is on hold

### Sample customers from the Figma

| Item | Where it was | To bring it back |
| --- | --- | --- |
| Kora Bank, Savanna Health, Lumo Telecom, Zuri Logistics, Nile Learning, Sahel Agro: quotes, people, results | `content/unverified.ts` (`STORIES`) | Delete `hold: true` once a customer is real and has agreed |
| Their six story pages, `/enterprise/customers/<name>` | `content/stories.ts`, route in `app/(site)/_on-hold/enterprise/customers/[slug]` | Move the route back, and the pages of customers no longer on hold reappear |
| Kora Bank quote on Mansa Interpret, Mansa Voice Agents, the industry pages, capability pages and use cases | Comes from the stories above | Comes back with the customer |
| "62% faster replies at Kora Bank" on Mansa Interpret | `Bento` in `components/ProductParts.tsx` | Now shows the We Love Plants quote and "100% research backed" |
| "Trusted by teams across Africa" on Mansa for Enterprise | `Proof` in `components/EnterpriseParts.tsx` | Comes back when Kora Bank, Sahel Agro and Savanna Health are real |
| "15+ organizations across Africa trust Mansa" | `CUSTOMER_COUNT` in `content/unverified.ts`, used in `components/Customers.tsx` | Heading now reads "Organizations building with Mansa" |
| The Customers page, `/enterprise/customers` (logos, We Love Plants quote) | `app/(site)/_on-hold/enterprise/customers/page.tsx`. Links were in the Enterprise and Resources menus, the footer and "Read customer stories" on Mansa Interpret | Move the page back and put the links back. Held on request on 18 Dec 2026 |

The logo strip on the homepage stays.

### Leaderboard

| Item | Where it was | To bring it back |
| --- | --- | --- |
| Leaderboard page and its CSV download, scores against GPT, Gemini, Claude, Llama and NLLB | `app/(site)/_on-hold/resources/leaderboard`, numbers in `content/unverified.ts` | Replace the numbers with real, published results, then move the folder back |
| "Leaderboard" in the top bar and the Resources menu | `NAV_LINKS` and `MENUS` in `content/site.ts` | Put the links back |
| Benchmark chart on the homepage | `app/(site)/page.tsx` | Put `<Benchmarks />` back |
| Leaderboard links on Mansa for Enterprise and Language mixing | `content/pages/enterprise.ts`, `content/pages/capabilities.ts` | Put the links back |

### Events

| Item | Where it was | To bring it back |
| --- | --- | --- |
| Events page, three recordings and three short sessions (hosts include sample customers; none of the videos exist) | `app/(site)/_on-hold/resources/events`, `content/videos.ts` | Publish the videos, fix the hosts, delete `hold: true`, move the folder back |
| Workshops on 15 and 22 January 2027 (speakers Ama Owusu, Chidi Nwosu, Tunde Adeyemi) | `content/videos.ts` (`WORKSHOPS`) | Confirm the dates and speakers, delete `hold: true` |
| "Events" in the Resources menu and the footer | `content/site.ts` | Put the links back |

### Blog posts that can't be verified

Held in `content/articles.ts`:

- *How we taught Mansa to follow code-switching*: claims about how the data was collected and how training works.
- *How we measure accuracy*: describes a test process and links to the leaderboard.
- *Building a speech dataset with community radio stations*: describes a partnership.
- *Tone matters*: claims about how the model learns tone.
- *Five ways clinics use Mansa*: a sample quote from Savanna Health.
- *Build a phone agent in Hausa*: uses an "Order status" template, a test number and call handoff, none of which are in the Voice Agents docs.

Still up: *Introducing Mansa Interpret*, *Mansa Agent connectors*, *Why African languages need their own AI*, *Reply language*, *Translating whole documents*. The blog's research list hides while the research posts are held. "Developer blog" is gone from the Developers menu, because its only post is held.

### Apps

| Item | Where it was |
| --- | --- |
| "Apps" column (desktop, iPhone, Android) and "Download apps" in the Products menu | `content/site.ts` |
| App Store and Google Play badges in the footer | `components/SiteFooter.tsx` |
| "On your phone" on the Products overview, "Mansa mobile apps" on Mansa TTS, "on iPhone and on Android" on Mansa Interpret | `content/pages/products.ts` |
| "The app" step in the Getting started guide | `content/articles.ts` |

## What was corrected

- **API prices** now match platform.mymansa.ai/docs/pricing: input tokens $2.00 and output tokens $5.00 per 1M. Translate and TTS cost $0.10 per 1,000 characters, Transcribe $0.17 per minute, and Voice Agents $0.20 per minute. "Cached input" is gone because the docs don't offer it. Web search and web fetch are gone from the rate list because the docs give no price for them yet. "No minimum spend" now says "Top up from $5", the docs' minimum.
- **Mansa TTS FAQ:** "$12 for 1 million characters" now reads $0.10 per 1,000 characters ($100 per million).
- **TechCabal:** the button links to the article itself (techcabal.com/2026/09/08/mansa-ai-african-languages/). The claim that it covered "bringing 1,000 African languages into AI" is gone, because nothing found supports it.
- The Mansa Voice Agents launch section now links to the Voice Agents docs instead of the held phone-agent post.

## Confirmed, so still up

- 74+ African languages and 100B+ language tokens.
- "98% API integration success rate" and "100% research backed".
- Plan prices: Free, Plus $12, Pro $35, Max $100, Teams from $35 per person.
- The Phrase and Blackbird logos, which may be used.
- We Love Plants: the quote, Evangeline Ndukwe and the result line.
- The launch news of 8 September 2026.

## Still up, waiting for confirmation

**Feature promises.** These are live unless someone says otherwise:

| Promise | Page | File |
| --- | --- | --- |
| Single sign-on, audit logs, dedicated support | Mansa for Enterprise (FAQ), Contact sales | `content/pages/enterprise.ts` lines 123, 156, 268 |
| Admin controls for products, languages, connectors and data | Mansa for Enterprise | `content/pages/enterprise.ts` lines 122, 134, 155 |
| Invoicing, onboarding, dedicated language work, help with deployment | Enterprise overview, Mansa API for business, Teams and enterprise pricing, launch news | `content/pages/enterprise.ts` lines 67, 195, 197; `content/pages/pricing.ts` lines 106, 110, 128 |
| Retention controls, a choice of where data is hosted, logs of who used Mansa Interpret | Mansa Interpret | `content/pages/products.ts` lines 224 to 228 |
| Files encrypted in transit and at rest | Mansa Translate | `content/pages/products.ts` line 284 |
| Bring your own number or connect your phone line. The Voice Agents docs only cover web conversations and webhooks | Mansa Voice Agents, Telecoms | `content/pages/products.ts` lines 424 to 426, `content/industries.ts` line 217 |
| Mansa Agent connects to email, calendar, Google Drive and GitHub, with approval before anything is sent | Mansa Agent, Mansa for Teams, a blog post, use cases | `content/pages/products.ts` lines 175 to 181, `content/pages/enterprise.ts` lines 103 and 154 |
| "Mansa models are tested on African languages before every release" | Mansa for Enterprise | `content/pages/enterprise.ts` line 135 |

**Other things to know:**

- **Languages.** TechCabal reported about 30 languages in production and data for more than 70. The site says "74+ African languages" throughout. That figure was confirmed, but someone may ask about the difference.
- **Tutorials.** Three tutorials play Mansa's own guide videos (from the team's Drive folder): *Your first chat*, *Translating text and documents* and *Turning text into speech*. The files are in `public/video/guides/`. The other seven tutorials are hidden until they have a video. To bring one back, give it `media` in `content/videos.ts`.
- **Native-speaker check.** Every African-language phrase on the product screens, in the hero transcript and in examples still needs a native speaker to check it (see `content/screens.ts`, `content/film.ts` and `content/products.ts`).

## Carried over from the current live site

- **Privacy Policy and Terms of Service** at `/privacy` and `/terms`, word for word, with the Ghana and United States versions. Keep these addresses: Mansa's Google sign-in points to the privacy policy. The words are in `content/legal.ts`.
- **Analytics:** Google Tag Manager, Google Analytics and Amplitude, with the same IDs, in `components/Analytics.tsx`. They run only on mymansa.ai, so previews and staging don't count as visits.
- **Old addresses:** the live repo's `firebase.json` redirects every address the old site had (`/ai`, `/tts`, the old use-case pages and so on; `/resources/customer-stories` goes to `/enterprise` while Customers is held) to the closest new page.
