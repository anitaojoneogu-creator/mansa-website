'use client';

import { type FormEvent, useState } from 'react';
import { CONTACT_EMAIL, FORMS, LINKS } from '@/content/site';
import type { Field } from './fields';
import { Icon } from './ui';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const problem = (el: Control) => {
  if (el.validity.valueMissing) return `Enter your ${el.dataset.ask}.`;
  if (el.validity.typeMismatch) return 'Enter a full email address, like name@company.com.';
  return '';
};

type Props = {
  id: string; // keeps field ids unique when a page has more than one form
  subject: string;
  fields: Field[];
  button: string;
  title?: string;
  text?: string;
  bar?: boolean; // one field and a button on a line, with no card
  /** `list` for sign-ups (newsletter, waiting lists, seats). Anything else is an enquiry, emailed to the team. */
  kind?: 'enquiry' | 'list';
  /** What shows once it has gone through. */
  done?: string;
  /** The button's words once it has gone through, on one-line forms. */
  doneButton?: string;
};

type State = '' | 'sending' | 'sent' | 'mailed' | 'failed';

/**
 * Every form on the site. It sends to Formspree (FORMS in content/site.ts) and says so in place.
 * Until a Formspree address is set, it opens the visitor's own email app with everything filled in.
 */
export function MailForm({ id, subject, fields, button, title, text, bar, kind = 'enquiry', done, doneButton = 'Subscribed' }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<{ for: string; is: State }>({ for: '', is: '' });
  const now = state.for === subject ? state.is : '';
  const endpoint = FORMS[kind];

  const check = (el: Control) => setErrors((all) => ({ ...all, [el.name]: problem(el) }));
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const controls = [...e.currentTarget.elements].filter((el): el is Control => el.matches('.field input, .field select, .field textarea'));
    setErrors(Object.fromEntries(controls.map((el) => [el.name, problem(el)])));
    const bad = controls.find((el) => !el.validity.valid);
    if (bad) return bad.focus();
    if (now === 'sending') return;
    const filled = controls.filter((el) => el.value).map((el) => [el.labels![0].textContent!.replace(' *', ''), el.value] as const);
    const set = (is: State) => setState({ for: subject, is });
    if (!endpoint) {
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(filled.map(([k, v]) => `${k}: ${v}`).join('\n'))}`;
      return set('mailed');
    }
    set('sending');
    const form = e.currentTarget;
    // Formspree files each answer under its label, and `_subject` names the form, so the email and the list say which form it was.
    const body = { ...Object.fromEntries(filled), _subject: subject, Form: subject, Page: location.pathname, _gotcha: (form.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value ?? '' };
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); set('sent'); form.reset(); })
      .catch(() => set('failed'));
  };

  const control = (f: Field) => {
    const error = errors[f.name];
    // Problems show when you leave a field, and clear as soon as they are fixed.
    const props = {
      id: `${id}-${f.name}`, name: f.name, required: Boolean(f.ask), 'data-ask': f.ask,
      'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-${f.name}-error` : undefined,
      onBlur: (e: { currentTarget: Control }) => { if (e.currentTarget.value) check(e.currentTarget); },
      onChange: (e: { currentTarget: Control }) => { if (error) check(e.currentTarget); if (now && now !== 'sending') setState({ for: '', is: '' }); },
    };
    if (f.type === 'select') return <span className="select"><select {...props} defaultValue=""><option value="">{f.placeholder}</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select><Icon name="down" /></span>;
    if (f.type === 'textarea') return <textarea {...props} rows={4} placeholder={f.placeholder} />;
    return <input {...props} type={f.type ?? 'text'} placeholder={f.placeholder} autoComplete={f.auto} {...(f.type === 'email' && { autoCapitalize: 'none', spellCheck: false })} />;
  };

  const label = now === 'sending' ? 'Sending' : now === 'sent' && bar ? doneButton : button;
  const action = (
    <button type="submit" className={`btn btn-primary ${bar ? 'btn-md' : 'btn-lg'}`} aria-disabled={now === 'sending' || undefined} data-done={(now === 'sent' && bar) || undefined}>
      {now === 'sent' && bar && <Icon name="check" />}{label} {!bar && now !== 'sending' && <Icon name="arrow" />}
    </button>
  );
  const thanks = done ?? (kind === 'list' ? 'You’re subscribed. Look out for our emails.' : 'Thank you. Your message is with our team, and we’ll reply to the email you gave.');
  return (
    <form className={bar ? 'bar-form' : 'card form'} noValidate onSubmit={submit} aria-label={title ? undefined : subject} aria-labelledby={title ? `${id}-title` : undefined}>
      {title && <h3 id={`${id}-title`}>{title}</h3>}
      {text && <p>{text}</p>}
      <div className={bar ? 'form-bar' : 'fields'}>
        {fields.map((f) => (
          <div className="field" key={f.name} data-wide={f.wide}>
            <label htmlFor={`${id}-${f.name}`} className={bar ? 'sr-only' : undefined}>{f.label}{f.ask && <span aria-hidden="true"> *</span>}</label>
            {control(f)}
            {f.ask && <p className="error" id={`${id}-${f.name}-error`} aria-live="polite">{errors[f.name]}</p>}
          </div>
        ))}
        {bar && action}
      </div>
      {!bar && <div className="form-foot"><p>By submitting, you agree to our <a href={LINKS.privacy}>privacy policy</a>.</p>{action}</div>}
      {/* A field people can't see. Bots fill it in, and Formspree drops anything that has it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
      <p className="sent" role="status" data-state={now || undefined}>
        {now === 'sent' && thanks}
        {now === 'failed' && <>That didn’t go through. Try again, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
        {now === 'mailed' && <>Your email app should open with this filled in. Press send there to reach us. Nothing opened? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
      </p>
    </form>
  );
}
