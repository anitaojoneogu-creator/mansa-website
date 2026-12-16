/** `ask` makes a field required, and is the word used in "Enter your ...". `wide` gives it a full row. */
export type Field = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'select' | 'textarea';
  ask?: string;
  placeholder?: string;
  options?: string[];
  auto?: string; // autocomplete
  wide?: boolean;
};

export const EMAIL: Field = { name: 'email', label: 'Work email', type: 'email', ask: 'work email', auto: 'email', placeholder: 'name@company.com' };
