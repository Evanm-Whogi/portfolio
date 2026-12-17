import Card from '@/components/ui/Card';
import { Icon } from '@iconify/react';
import technologies from '@/data/technologies.json';

const categories = [
    { title: 'Backend', icon: 'lucide:server', items: technologies.backend },
    { title: 'Frontend', icon: 'lucide:layout-template', items: technologies.frontend },
    { title: 'Tools', icon: 'lucide:wrench', items: technologies.tools },
];

export default function Stacks() {
    return (
        <section id="technologies" className="container mx-auto text-primary mb-12 scroll-mt-20">
            <h1 className="text-4xl font-bold text-primary text-left">Technologies</h1>
            <h2 className="text-lg text-muted pb-4 text-left">Over the years, I have worked with a variety of technologies. Here are some of the featured technologies I have experience with:</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <Card key={category.title} className="flex flex-col gap-4 shadow-md">
                        <div className="flex items-center justify-between border-b border-borders pb-3">
                            <div className="flex items-center gap-2">
                                <Icon icon={category.icon} className="size-5 text-muted" />
                                <h3 className="text-xl font-semibold">{category.title}</h3>
                            </div>
                            <span className="text-xs text-muted tabular-nums rounded-full border border-borders px-2 py-0.5">{category.items.length}</span>
                        </div>
                        <ul className="flex flex-wrap gap-2">
                            {category.items.map((tech) => {
                                const Pill = tech.topic ? 'a' : 'span'
                                return (
                                    <li key={tech.name} style={{ '--c': tech.color } as React.CSSProperties}>
                                        <Pill
                                            {...(tech.topic && {
                                                href: `https://github.com/search?q=user%3AEvanm-Whogi+topic%3A${tech.topic}&type=repositories`,
                                                target: '_blank',
                                                rel: 'noopener noreferrer',
                                                title: `See my ${tech.name} projects on GitHub`,
                                            })}
                                            className="group flex items-center gap-2 rounded-full border border-borders bg-background py-1 pl-1 pr-3 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-(--c) hover:bg-[color-mix(in_srgb,var(--c)_12%,var(--background))] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                                        >
                                            <span className="rounded-full p-1 bg-[color-mix(in_srgb,var(--c)_15%,transparent)]">
                                                <Icon icon={tech.image} className="size-5" />
                                            </span>
                                            {tech.name}
                                        </Pill>
                                    </li>
                                )
                            })}
                        </ul>
                    </Card>
                ))}
            </div>
        </section>
    )
}
