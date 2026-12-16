'use client';

import { type FormEvent, useState } from 'react';
import { CONTACT_EMAIL, LINKS } from '@/content/site';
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
};

/** Every form on the site. There is no server yet, so it opens the visitor's own email app with everything filled in. */
export function MailForm({ id, subject, fields, button, title, text, bar }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentFor, setSentFor] = useState('');
  const sent = sentFor === subject;

  const check = (el: Control) => setErrors((all) => ({ ...all, [el.name]: problem(el) }));
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const controls = [...e.currentTarget.elements].filter((el): el is Control => el.matches('.field input, .field select, .field textarea'));
    setErrors(Object.fromEntries(controls.map((el) => [el.name, problem(el)])));
    const bad = controls.find((el) => !el.validity.valid);
    if (bad) return bad.focus();
    const lines = controls.filter((el) => el.value).map((el) => `${el.labels![0].textContent!.replace(' *', '')}: ${el.value}`);
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setSentFor(subject);
  };

  const control = (f: Field) => {
    const error = errors[f.name];
    // Problems show when you leave a field, and clear as soon as they are fixed.
    const props = {
      id: `${id}-${f.name}`, name: f.name, required: Boolean(f.ask), 'data-ask': f.ask,
      'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-${f.name}-error` : undefined,
      onBlur: (e: { currentTarget: Control }) => { if (e.currentTarget.value) check(e.currentTarget); },
      onChange: (e: { currentTarget: Control }) => { if (error) check(e.currentTarget); setSentFor(''); },
    };
    if (f.type === 'select') return <span className="select"><select {...props} defaultValue=""><option value="">{f.placeholder}</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select><Icon name="down" /></span>;
    if (f.type === 'textarea') return <textarea {...props} rows={4} placeholder={f.placeholder} />;
    return <input {...props} type={f.type ?? 'text'} placeholder={f.placeholder} autoComplete={f.auto} {...(f.type === 'email' && { autoCapitalize: 'none', spellCheck: false })} />;
  };

  const action = <button type="submit" className={`btn btn-primary ${bar ? 'btn-md' : 'btn-lg'}`}>{button} {!bar && <Icon name="arrow" />}</button>;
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
      <p className="sent" role="status">{sent && <>Your email app should open with this filled in. Press send there to reach us. Nothing opened? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}</p>
    </form>
  );
}
