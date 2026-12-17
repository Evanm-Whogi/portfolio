'use client';
import Link from 'next/link';
import NavLink from '@/components/ui/NavLink';
import ThemeToggle from '@/components/theme/ThemeToggle';
import AnimationToggle from '@/components/theme/AnimationToggle';
import { useState, useRef, useEffect } from 'react';

const sections = [
    { href: '/#experience', label: 'Experience' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#technologies', label: 'Technologies' },
    { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeHref, setActiveHref] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    // Close the menu on outside click
    useEffect(() => {
        if (!mobileMenuOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                closeMobileMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [mobileMenuOpen]);

    // Scrollspy: the active section is the last one whose top has passed 30% of the viewport
    useEffect(() => {
        const update = () => {
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            let current: string | null = null;
            for (const { href } of sections) {
                const el = document.getElementById(href.slice(2));
                if (el && (atBottom || el.getBoundingClientRect().top <= window.innerHeight * 0.3)) current = href;
            }
            setActiveHref(current);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    return (
        <nav ref={navRef} className="sticky top-3 mt-3 z-40 px-4 text-sm">
            <div className="relative max-w-3xl mx-auto px-4 bg-foreground/90 backdrop-blur border border-borders rounded-2xl shadow-sm flex flex-wrap items-center justify-between">
                <Link href="/" onClick={() => { closeMobileMenu(); window.scrollTo({ top: 0 }); }} className="flex items-center h-12 text-xl font-semibold text-primary">Evan</Link>

                <div className="flex items-center gap-2">
                    <AnimationToggle />
                    <ThemeToggle />
                    <button
                        onClick={() => setMobileMenuOpen(prev => !prev)}
                        type="button"
                        aria-expanded={mobileMenuOpen}
                        aria-controls="navbar-menu"
                        className="p-1 text-muted rounded-md md:hidden hover:text-primary"
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                    </button>
                </div>

                <div id="navbar-menu" className={`${mobileMenuOpen ? '' : 'hidden'} w-full md:block md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2 text-sm`}>
                    <ul className="font-medium flex flex-col pb-4 md:pb-0 md:flex-row md:space-x-6">
                        {sections.map(({ href, label }) => (
                            <li key={href}>
                                <NavLink href={href} onClick={closeMobileMenu} active={activeHref === href} className="hover:text-primary transition-colors">{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    )
}
