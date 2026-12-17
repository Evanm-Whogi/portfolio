'use client';
import { useActionState, useState } from 'react';
import { Icon } from '@iconify/react';
import Card from '@/components/ui/Card';
import { sendContact } from './actions';

const EMAIL = 'evan@etm.sh';

const links = [
    { href: `mailto:${EMAIL}`, icon: 'ic:baseline-email', name: 'Email', label: EMAIL, color: '#ea4335' },
    { href: 'https://www.linkedin.com/in/evanm-whogi/', icon: 'bxl:linkedin-square', name: 'LinkedIn', label: 'evanm-whogi', color: '#0a66c2' },
    { href: 'https://github.com/Evanm-Whogi', icon: 'bxl:github', name: 'GitHub', label: 'Evanm-Whogi', color: '#8b949e' },
];

const field = 'w-full rounded-lg border border-borders bg-background py-2.5 pl-10 pr-3 text-primary placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';
const MAX = 5000;

function Field({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
    return (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
            {label}
            <span className="relative">
                <Icon icon={icon} className="pointer-events-none absolute left-3 top-3 size-5 text-muted" />
                {children}
            </span>
        </label>
    );
}

export default function Contact() {
    const [state, action, pending] = useActionState(sendContact, null);
    const [length, setLength] = useState(0);
    const [copied, setCopied] = useState(false);

    const copyEmail = () => navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    });

    return (
        <section id="contact" className="container mx-auto text-primary mt-20 mb-12 border-t border-borders pt-12 scroll-mt-20">
            <h1 className="text-4xl font-bold text-left pb-4">Get in touch</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="flex flex-col gap-5 shadow-md">
                    <div className="flex items-center justify-between border-b border-borders pb-3">
                        <div className="flex items-center gap-2">
                            <Icon icon="lucide:radio" className="size-5 text-muted" />
                            <h3 className="text-xl font-semibold">Reach me</h3>
                        </div>
                        <span className="flex items-center gap-2 rounded-full border border-green-500/40 bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-600 dark:text-green-400">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
                                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                            </span>
                            Open to work
                        </span>
                    </div>

                    <ul className="flex flex-col gap-2">
                        {links.map(({ href, icon, label, name, color }) => (
                            <li key={href} style={{ '--c': color } as React.CSSProperties} className="group relative flex items-center gap-3 rounded-lg border border-borders bg-background p-2.5 transition-all duration-200 hover:border-(--c) hover:bg-[color-mix(in_srgb,var(--c)_8%,var(--background))]">
                                <span className="rounded-lg p-2 bg-[color-mix(in_srgb,var(--c)_15%,transparent)] text-(--c)">
                                    <Icon icon={icon} className="size-6" />
                                </span>
                                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex min-w-0 flex-1 flex-col after:absolute after:inset-0">
                                    <span className="text-xs uppercase tracking-widest text-muted">{name}</span>
                                    <span className="truncate font-medium">{label}</span>
                                </a>
                                {href.startsWith('mailto:') ? (
                                    <button type="button" onClick={copyEmail} title="Copy email" className="relative z-10 rounded-md p-1.5 text-muted transition-colors hover:bg-foreground hover:text-primary hover:cursor-pointer">
                                        <Icon icon={copied ? 'lucide:check' : 'lucide:copy'} className="size-4" />
                                        <span className="sr-only">{copied ? 'Copied' : 'Copy email address'}</span>
                                    </button>
                                ) : (
                                    <Icon icon="lucide:arrow-up-right" className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--c)" />
                                )}
                            </li>
                        ))}
                    </ul>

                    <p className="border-t border-borders pt-4 text-muted leading-relaxed">Have a project in mind, an opportunity, or just want to say hi? Drop me a message.</p>
                </Card>

                <Card className="lg:col-span-2 flex flex-col gap-4 shadow-md">
                    <div className="flex items-center justify-between border-b border-borders pb-3">
                        <div className="flex items-center gap-2">
                            <Icon icon="lucide:send" className="size-5 text-muted" />
                            <h3 className="text-xl font-semibold">Send a message</h3>
                        </div>
                        <span className="text-xs text-muted rounded-full border border-borders px-2 py-0.5">All fields required</span>
                    </div>

                    {state?.ok ? (
                        <div role="status" className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center">
                            <span className="rounded-full bg-green-500/15 p-3 text-green-500">
                                <Icon icon="lucide:check" className="size-8" />
                            </span>
                            <p className="text-2xl font-semibold">Message sent!</p>
                            <p className="text-muted">Thanks for reaching out, I'll get back to you soon.</p>
                        </div>
                    ) : (
                        <form action={action} className="flex flex-col gap-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Field icon="lucide:user" label="Name">
                                    <input name="name" required maxLength={100} autoComplete="name" placeholder="Jane Doe" className={field} />
                                </Field>
                                <Field icon="lucide:mail" label="Email">
                                    <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="jane@example.com" className={field} />
                                </Field>
                            </div>

                            <Field icon="lucide:message-square" label="Message">
                                <textarea name="message" required minLength={10} maxLength={MAX} rows={6} placeholder="Tell me a bit about what you have in mind…" onChange={(e) => setLength(e.target.value.length)} className={`${field} resize-y`} />
                            </Field>

                            {/* Honeypot for bots, hidden from people and screen readers */}
                            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                            {state && !state.ok && (
                                <p role="alert" className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-500">
                                    <Icon icon="lucide:circle-alert" className="size-4 shrink-0" /> {state.message}
                                </p>
                            )}

                            <div className="flex items-center justify-between gap-4">
                                <span className="text-xs text-muted tabular-nums">{length} / {MAX}</span>
                                <button type="submit" disabled={pending} className="group flex items-center gap-2 rounded-lg border border-borders bg-primary px-5 py-2.5 font-medium text-background transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:cursor-pointer disabled:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                                    {pending ? 'Sending…' : 'Send message'}
                                    <Icon icon={pending ? 'lucide:loader-circle' : 'lucide:send'} className={`size-4 ${pending ? 'animate-spin' : 'transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}`} />
                                </button>
                            </div>
                        </form>
                    )}
                </Card>
            </div>
        </section>
    );
}
