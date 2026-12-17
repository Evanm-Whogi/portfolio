import { Icon } from '@iconify/react';

const casualLinks = [
    { href: 'https://discord.com/users/202967961298927616', icon: 'bxl:discord-alt', label: 'Discord', color: '#5865F2' },
    { href: 'https://steamcommunity.com/id/Whogi/', icon: 'bxl:steam', label: 'Steam', color: '#66C0F4' },
];

export default function Footer() {
    return (
        <footer className="mt-10 w-full border-t border-borders bg-foreground text-primary">
            <div className="container mx-auto px-4 md:px-0">
                <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-2xl font-semibold">Evan</p>
                        <p className="text-sm text-muted">Software Engineer · Systems Administrator</p>
                    </div>

                    <div className="flex flex-col gap-2 sm:items-end">
                        <p className="text-xs font-medium uppercase tracking-widest text-muted">Off the clock:</p>
                        <ul className="flex flex-wrap gap-2">
                            {casualLinks.map(({ href, icon, label, color }) => (
                                <li key={href} style={{ '--c': color } as React.CSSProperties}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 rounded-full border border-borders bg-background py-1 pl-1 pr-3 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-(--c) hover:bg-[color-mix(in_srgb,var(--c)_12%,var(--background))] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                    >
                                        <span className="rounded-full p-1 bg-[color-mix(in_srgb,var(--c)_15%,transparent)] text-(--c)">
                                            <Icon icon={icon} className="size-5" />
                                        </span>
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col-reverse items-center gap-2 border-t border-borders py-4 text-sm text-muted sm:flex-row sm:justify-between">
                    <p>© {new Date().getFullYear()} <a href="https://chit.sh/" className="hover:text-primary transition-colors">chit.sh</a>. All rights reserved.</p>
                    <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors">
                        Back to top <Icon icon="lucide:arrow-up" className="size-4" />
                    </a>
                </div>
            </div>
        </footer>
    )
}
