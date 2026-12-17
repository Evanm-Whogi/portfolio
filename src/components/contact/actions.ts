'use server';
import nodemailer from 'nodemailer';

export type ContactState = { ok: boolean; message: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
    // Honeypot: real users never see or fill this field
    if (formData.get('company')) return { ok: true, message: 'Thanks! Your message was sent.' };

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || name.length > 100 || /[\r\n]/.test(name)) return { ok: false, message: 'Please enter your name (max 100 characters).' };
    if (!EMAIL_RE.test(email) || email.length > 254) return { ok: false, message: 'Please enter a valid email address.' };
    if (message.length < 10 || message.length > 5000) return { ok: false, message: 'Message must be 10–5000 characters.' };

    const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
        console.error('Contact form: missing SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL');
        return { ok: false, message: 'The contact form is not configured yet. Please try again later.' };
    }

    // shortcut: no rate limiting beyond the honeypot, add one if spam gets through
    try {
        const port = Number(SMTP_PORT);
        await nodemailer.createTransport({
            host: SMTP_HOST,
            port,
            secure: port === 465, // 465 is implicit TLS; 587/25 upgrade via STARTTLS
            requireTLS: true, // refuse to send credentials if STARTTLS is stripped or unavailable
            auth: { user: SMTP_USER, pass: SMTP_PASS },
        }).sendMail({
            from: CONTACT_FROM_EMAIL,
            to: CONTACT_TO_EMAIL,
            replyTo: { name, address: email },
            subject: `Portfolio contact from ${name}`,
            text: `From: ${name} <${email}>\n\n${message}`,
        });
    } catch (err) {
        console.error('Contact form: SMTP send failed', err);
        return { ok: false, message: 'Something went wrong sending your message. Please try again.' };
    }
    return { ok: true, message: 'Thanks! Your message was sent.' };
}
