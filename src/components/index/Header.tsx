import { Icon } from '@iconify/react';

export default function Header() {

    return (
        <div className="container mx-auto flex flex-col text-primary pt-16 pb-8 mb-8 px-4 md:px-0 text-left space-y-2">
            <h1 className="text-6xl font-bold text-left">
                My name's{' '}
                <span tabIndex={0} title="Hover me" className="group relative inline-grid justify-items-start cursor-help outline-none perspective-[600px]">
                    <span className="col-start-1 row-start-1 transition-transform duration-500 backface-hidden group-hover:transform-[rotateX(180deg)] group-focus:transform-[rotateX(180deg)]"><span className="underline decoration-dotted decoration-accent decoration-2 underline-offset-8">Evan</span>.</span>
                    <span aria-hidden="true" className="col-start-1 row-start-1 text-accent transition-transform duration-500 backface-hidden transform-[rotateX(-180deg)] group-hover:transform-[rotateX(0deg)] group-focus:transform-[rotateX(0deg)]"><span className="underline decoration-dotted decoration-accent decoration-2 underline-offset-8">Whogi</span>.</span>
                </span>
            </h1>
            <h2 className="text-xl pt-1 text-muted">Software Engineer · Systems Administrator</h2>
            <h2 className="text-lg text-muted max-w-3xl">I'm a second-year computer science student and freelance web developer with a passion for coding and system administration I love building clean, functional web experiences and constantly learning new things along the way.</h2>
            
            {/* Social Media Icons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
                {[
                    { href: '#contact', icon: 'ic:baseline-email', label: 'Email me' },
                    { href: 'https://github.com/Evanm-Whogi', icon: 'bxl:github', label: 'Evanm-Whogi' },
                    { href: 'https://www.linkedin.com/in/evanm-whogi/', icon: 'bxl:linkedin-square', label: 'evanm-whogi' },
                ].map(({ href, icon, label }) => (
                    <a key={href} href={href} className="flex items-center gap-2 rounded-lg bg-foreground border border-borders px-4 py-2 text-primary hover:text-accent transition-colors">
                        <Icon icon={icon} className="size-6" />
                        <span className="font-medium">{label}</span>
                    </a>
                ))}
            </div>
        </div>
    )
}
