import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import nodemailer from 'nodemailer';

const dir = () => process.env.DATA_DIR || 'data';
const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max) : '');

export function validate(body = {}) {
  const values = { name: clean(body.name, 80), phone: clean(body.phone, 20), pest: clean(body.pest, 80), area: clean(body.area, 80), message: clean(body.message, 1000) };
  const errors = {};
  if (values.name.length < 2) errors.name = 'Enter your name.';
  const digits = values.phone.replace(/\D/g, '').replace(/^(0|91)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = 'Enter a 10-digit Indian mobile number.';
  return { values, errors, phone: `+91${digits}`, ok: !Object.keys(errors).length };
}

/** Saves first, then emails. A mail failure never loses the lead. */
export async function saveLead(values, phone) {
  const lead = { at: new Date().toISOString(), ...values, phone };
  await mkdir(dir(), { recursive: true });
  await appendFile(join(dir(), 'leads.jsonl'), JSON.stringify(lead) + '\n', { mode: 0o600 });
  if (process.env.SMTP_HOST && process.env.LEAD_TO) {
    sendMail(lead).catch((e) => console.error('Lead saved, but the email failed:', e.message));
  }
}

function sendMail(l) {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer
    .createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } })
    .sendMail({
      from: process.env.SMTP_USER, to: process.env.LEAD_TO,
      subject: `New enquiry: ${l.pest || 'pest control'}${l.area ? ` in ${l.area}` : ''}`,
      text: `Name: ${l.name}\nPhone: ${l.phone}\nProblem: ${l.pest || 'not sure'}\nArea: ${l.area || '-'}\nMessage: ${l.message || '-'}\nTime: ${l.at}`,
    });
}
