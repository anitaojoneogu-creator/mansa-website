'use client';

import { useState } from 'react';
import { LANGUAGES } from '@/content/languages';
import { PRODUCTS } from '@/content/products';
import { EMAIL, type Field } from './fields';
import { MailForm } from './MailForm';
import { Eyebrow, Icon, type IconName } from './ui';

const TOPICS: { id: string; icon: IconName; name: string; about: string; title: string; text: string }[] = [
  { id: 'sales', icon: 'user', name: 'Sales', about: 'Plans, pricing and rollout for your team.', title: 'Sales enquiry', text: 'Tell us about your organization and the languages you need.' },
  { id: 'partnerships', icon: 'link', name: 'Partnerships', about: 'Research, data and ecosystem partners.', title: 'Partnership enquiry', text: 'Tell us who you are and what you would like to build together.' },
  { id: 'research', icon: 'globe', name: 'Research', about: 'Collaborate with the African Languages Lab.', title: 'Research enquiry', text: 'Tell us about your work and the languages you study.' },
  { id: 'support', icon: 'chat', name: 'General support', about: 'Questions about your account or the app.', title: 'Support request', text: 'Tell us what happened and which Mansa product you were using.' },
];

const FIELDS: Field[] = [
  { ...EMAIL, wide: true },
  { name: 'first', label: 'First name', ask: 'first name', auto: 'given-name' },
  { name: 'last', label: 'Last name', ask: 'last name', auto: 'family-name' },
  { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', auto: 'tel', placeholder: '+234' },
  { name: 'job', label: 'Job title', auto: 'organization-title' },
  { name: 'company', label: 'Company name', auto: 'organization' },
  { name: 'size', label: 'Company size', type: 'select', placeholder: 'Select company size', options: ['1 to 10 people', '11 to 50 people', '51 to 200 people', '201 to 1,000 people', 'More than 1,000 people'] },
  { name: 'product', label: 'Which Mansa product are you interested in?', type: 'select', placeholder: 'Select product', options: [...PRODUCTS.map((p) => p.name), 'Mansa API', 'Not sure yet'], wide: true },
  { name: 'languages', label: 'Which languages do you need?', type: 'select', placeholder: 'Select languages', options: ['Several languages', ...LANGUAGES.map((l) => l.name)], wide: true },
  { name: 'needs', label: 'Tell us about your needs', type: 'textarea', placeholder: 'Tell us about the workflow, challenge or opportunity.', wide: true },
];

export function Contact() {
  const [topic, setTopic] = useState(TOPICS[0]);
  return (
    <section className="section contact-wrap" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div>
          <Eyebrow>Contact Mansa</Eyebrow>
          <h2 id="contact-title">How can we help?</h2>
          <p className="under">Tell us what you need and we’ll route your enquiry to the right team.</p>
          <fieldset className="topics">
            <legend className="sr-only">What is your enquiry about?</legend>
            {TOPICS.map((t) => (
              <label key={t.id}>
                <input type="radio" name="topic" value={t.id} checked={t === topic} onChange={() => setTopic(t)} />
                <i className="icon-tile"><Icon name={t.icon} /></i><span><strong>{t.name}</strong><small>{t.about}</small></span>
              </label>
            ))}
          </fieldset>
        </div>
        <MailForm id="c" subject={topic.title} title={topic.title} text={topic.text} fields={FIELDS} button="Submit enquiry" />
      </div>
    </section>
  );
}
