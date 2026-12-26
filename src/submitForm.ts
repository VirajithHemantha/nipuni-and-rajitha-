import { wedding } from './config';

/** Saves a form to the Google Sheet. Throws unless the script confirms the row was saved. */
export async function submitForm(sheet: 'RSVP' | 'Wishes', fields: Record<string, string>) {
  if (!wedding.formEndpoint) throw new Error('formEndpoint is not set in src/config.ts');

  const body = new FormData();
  body.append('sheet', sheet);
  Object.entries(fields).forEach(([key, value]) => body.append(key, value));

  const response = await fetch(wedding.formEndpoint, { method: 'POST', body });
  const data = await response.json();
  if (data.result !== 'success') throw new Error(data.error || 'The form could not be saved');
}
