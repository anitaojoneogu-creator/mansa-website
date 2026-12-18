import type { IconName } from '@/components/ui';
import { LINKS } from '../site';
import type { Page } from '../types';
import type { Plan } from './enterprise';

// The pricing pages. Sections of kind "custom" are drawn by components/Pricing.tsx.
// CONFIRM every price, limit and FAQ answer before launch. The Figma has the FAQ questions but not the answers.

const SALES = { label: 'Contact sales', href: LINKS.sales };
const DOCS = { label: 'Read the docs', href: LINKS.docs };

export const PRICING_TABS: [name: string, href: string][] = [['Individual', '/pricing'], ['API', '/pricing/api'], ['Enterprise', '/pricing/enterprise']];

export type Tier = { icon: IconName; name: string; about: string; price: string; action: string; lead?: string; points: string[]; best?: boolean };
export const TIERS: Tier[] = [
  { icon: 'chat', name: 'Free', about: 'Forever free', price: '$0', action: 'Get started', points: ['Mansa Chat', 'Mansa Tools: Translate, Transcribe and TTS', 'Monthly credits for Chat and Tools', 'Pay as you go when credits run out'] },
  { icon: 'spark', name: 'Plus', about: 'For everyday productivity', price: '$12', action: 'Get Plus', lead: 'Everything in Free, plus:', points: ['More monthly credits than Free', 'Mansa Agent for quick answers and actions', 'More included Mansa Tools usage', '3 active automations', '1 GB agent workspace'] },
  { icon: 'star', name: 'Pro', about: 'For power users and teams', price: '$35', action: 'Get Pro', lead: 'Everything in Plus, plus:', points: ['More monthly credits than Plus', 'Mansa Agent with deep research', 'Even more included Tools usage', 'Delegation', '15 active automations', '3 GB agent workspace'], best: true },
  { icon: 'layers', name: 'Max', about: 'For heavy, high-volume use', price: '$100', action: 'Get Max', lead: 'Everything in Pro, plus:', points: ['More monthly credits than Pro', 'Highest included Tools usage', '50 active automations', '8 GB agent workspace', 'Highest usage limits on Chat and Agent'] },
];

// true draws a tick, and false draws a dash.
export const COMPARE: { group: string; rows: [name: string, ...values: (string | boolean)[]][] }[] = [
  {
    group: 'Features and capabilities',
    rows: [
      ['Mansa Chat', true, true, true, true],
      ['Mansa Tools: Translate, Transcribe and TTS', true, true, true, true],
      ['Mansa Agent', false, 'Quick answers', 'Deep research', 'Deep research'],
      ['Delegation', false, false, true, true],
      ['Active automations', false, '3', '15', '50'],
      ['Agent workspace', false, '1 GB', '3 GB', '8 GB'],
    ],
  },
  {
    group: 'Usage',
    rows: [
      ['Monthly credits', 'Included', 'More', 'More', 'Most'],
      ['Usage limits on Chat and Agent', 'Standard', 'Higher', 'Higher', 'Highest'],
    ],
  },
];

export const INDIVIDUAL: Page = {
  title: 'Pricing', description: 'Start free with Mansa Chat and Tools. Paid plans from $12 a month add Mansa Agent, automations and more credits.',
  crumbs: [{ label: 'Pricing', href: '' }],
  sections: [
    { kind: 'custom', name: 'tiers' },
    {
      kind: 'split', id: 'credits', tone: 'cream', label: 'Mansa Credits', title: 'One balance for everything you do', text: 'Every plan includes monthly credits for Mansa Chat, Mansa Agent and the Mansa Tools. When they run out, you can keep going and pay as you go.',
      items: [
        { title: 'Included every month', text: 'Your plan adds credits at the start of each billing cycle.' },
        { title: 'Shared across products', text: 'Use credits for Mansa Chat, Mansa Agent, Mansa Translate, Mansa Transcribe and Mansa TTS.' },
        { title: 'Pay as you go', text: 'Top up when you need more, at the rates on the API tab.' },
      ],
    },
    { kind: 'custom', name: 'compare' },
    {
      kind: 'faq',
      items: [
        ['What’s included in the Free plan?', 'Mansa Chat and the Mansa Tools, with monthly credits to spend on them. No card is needed to start.'],
        ['What happens when I run out of monthly credits?', 'You can pay as you go from a topped-up balance, move to a larger plan, or wait for next month’s credits.'],
        ['Can I change my plan at any time?', 'Yes. You can move up or down from your account settings.'],
        ['Do you offer custom pricing for large teams?', 'Yes. Teams start from $35 per person, and Enterprise has custom pricing. Contact sales to talk it through.'],
        ['Is Mansa Translate, Mansa Transcribe and Mansa TTS usage included in my plan?', 'Each plan includes some Tools usage, and larger plans include more. Beyond that, these tools are paid from your Mansa Credits.'],
        ['Do unused credits roll over?', 'Monthly credits are added at the start of each billing cycle and are meant to be used in that cycle. Your account shows what you have left and when it renews.'],
        ['How is API usage billed versus my plan credits?', 'Your plan covers the Mansa app. API usage is billed separately, by usage, from your Mansa Credits balance.'],
      ],
    },
    { kind: 'cta', photo: 'dusk', title: 'Start free, upgrade when you need more', actions: [{ label: 'Get started', href: LINKS.app }, SALES] },
  ],
};

// API prices, from platform.mymansa.ai/docs/pricing and /docs/voice-agents (18 Dec 2026). Web search and web fetch have no price there yet, so they aren't listed.
export const TOKENS: [name: string, price: string][] = [['Input', '$2.00'], ['Output', '$5.00']];
export const RATES: [name: string, about: string, price: string, unit: string][] = [
  ['Mansa Translate', 'Text, documents and batches', '$0.10', 'per 1,000 characters ($100 per 1M)'],
  ['Mansa Transcribe', 'Speech to text', '$0.17', 'per audio minute ($10 per hour)'],
  ['Mansa TTS', 'Natural speech', '$0.10', 'per 1,000 characters ($100 per 1M)'],
  ['Mansa Voice Agents', 'Live voice conversations', '$0.20', 'per minute, billed by the second'],
];

export const API_PRICING: Page = {
  title: 'API pricing', description: 'API usage is billed by usage from your Mansa Credits balance. Top up from $5 to start.',
  crumbs: [{ label: 'Pricing', href: '/pricing' }, { label: 'API', href: '' }],
  sections: [
    { kind: 'custom', name: 'model' },
    { kind: 'custom', name: 'rates' },
    { kind: 'split', title: 'Start building today', text: 'Get an API key, make your first call and scale when you are ready.', actions: [{ label: 'Get an API key', href: LINKS.console }, DOCS], media: { screen: 'chat', photo: 'night' } },
    {
      kind: 'faq',
      items: [
        ['How is API usage billed versus my plan credits?', 'API usage is billed by usage from your Mansa Credits balance. Your monthly plan covers the Mansa app, not API calls.'],
        ['What’s the difference between max_tokens and what I’m charged?', 'max_tokens is a ceiling on how long a reply can be. You are charged for the tokens Mansa actually reads and writes, which is often less.'],
        ['Can I set spending limits?', 'Yes. You can track credits and set limits in the console.'],
        ['Do you offer volume pricing?', 'Yes, for larger workloads. Contact sales with the volume you expect.'],
        ['Where can I see my usage?', 'In the console.'],
      ],
    },
    { kind: 'cta', photo: 'night', title: 'Build with the Mansa API', actions: [DOCS, { label: 'Talk to sales', href: LINKS.sales }] },
  ],
};

export const ORGANIZATIONS: Plan[] = [
  { name: 'Teams', about: 'For teams that work across languages', price: 'From $35 / person', action: { label: 'Get Teams', href: LINKS.sales }, points: ['Pro or Max for each person who needs it', 'Mansa Agent with deep research and delegation', 'Mansa Translate, Mansa Transcribe and Mansa TTS paid from Mansa Credits', 'Help choosing the right plan for your team'] },
  { name: 'Enterprise', about: 'For organizations at scale', price: 'Custom pricing', action: SALES, points: ['Onboarding support', 'Custom rate limits and invoicing', 'Dedicated language work', 'Help with deployment'], dark: true },
];

export const ENTERPRISE_PRICING: Page = {
  title: 'Teams and enterprise pricing', description: 'Mansa for Teams starts from $35 per person. Enterprise has custom pricing, onboarding and dedicated language work.',
  crumbs: [{ label: 'Pricing', href: '/pricing' }, { label: 'Enterprise', href: '' }],
  sections: [
    { kind: 'custom', name: 'organizations' },
    {
      kind: 'features', tone: 'cream', title: 'Built for how organizations work',
      items: [
        { icon: 'shield', title: 'Security and privacy', text: 'Your data stays private and is handled to your requirements.' },
        { icon: 'users', title: 'Admin and access', text: 'Manage seats, roles and usage across teams.' },
        { icon: 'globe', title: 'Language work', text: 'Work with our research team on the languages you need.' },
      ],
    },
    {
      kind: 'faq',
      items: [
        ['How much does Mansa for Teams cost?', 'It starts from $35 per person a month. The total depends on which plan each person needs.'],
        ['How much does the Enterprise plan cost?', 'Enterprise has custom pricing based on your team size, the products you use and the language work you need. Contact sales for a quote.'],
        ['Do you offer volume discounts?', 'Yes, for larger teams and higher API usage. Contact sales to talk it through.'],
        ['Can we pay by invoice?', 'Yes, invoicing is available on Enterprise plans.'],
        ['How do we get started?', 'Contact sales with your team size and the languages you need. You can also start on the Free plan today and upgrade later.'],
      ],
    },
    { kind: 'cta', photo: 'seeds', title: 'Talk to us about your organization', actions: [SALES, { label: 'See Mansa for Teams', href: '/enterprise/teams' }] },
  ],
};
