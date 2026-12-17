'use client';
import { useState, useEffect, useCallback } from "react";
import Card from "@/components/ui/Card"
import Badge from "@/components/ui/Badge"
import Button from "@/components/ui/Button";
import projects from "@/data/projects.json"
import { Icon } from "@iconify/react";
import Image from "next/image";

// Pills without an entry here fall back to a text badge.
const pillIcons: Record<string, string> = {
    "Next.js": "devicon:nextjs",
    "TypeScript": "devicon:typescript",
    "JavaScript": "devicon:javascript",
    "Tailwind CSS": "devicon:tailwindcss",
    "Vue": "devicon:vuejs",
    "Express": "devicon:express",
    "PostgreSQL": "devicon:postgresql",
    "MySQL": "devicon:mysql",
    "DrizzleORM": "devicon:drizzle",
    "Sequelize": "devicon:sequelize",
    "Redis": "devicon:redis",
    "Socket.io": "devicon:socketio",
    "Grafana": "devicon:grafana",
    "MapLibre": "simple-icons:maplibre",
    "Three.js": "devicon:threejs",
};

export default function FeaturedProjects() {
    const [showAll, setShowAll] = useState(false);
    const visibleProjects = showAll ? projects : projects.slice(0, 4);

    const [modalState, setModalState] = useState({
      isOpen: false,
      images: [] as any[],
      index: 0,
    });

    const openModal = useCallback((images: any[], index: number) => setModalState({ isOpen: true, images, index }), []);
    const closeModal = useCallback(() => setModalState(prev => ({ ...prev, isOpen: false })), []);
    const nextImage = useCallback(() => setModalState(prev => ({ ...prev, index: (prev.index + 1) % prev.images.length, })) , []);
    const prevImage = useCallback(() => setModalState(prev => ({ ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length,})), []);

    // Lock scroll when modal is open
    useEffect(() => {
        document.body.classList.toggle('overflow-hidden', modalState.isOpen);
        return () => document.body.classList.remove('overflow-hidden');
    }, [modalState.isOpen]);

    useEffect(() => {
        if (!modalState.isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeModal();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [modalState.isOpen, nextImage, prevImage, closeModal]);

    return (
        <section id="projects" className="container mx-auto text-primary mb-12 scroll-mt-20">
            <div className="flex flex-col md:flex-row pb-4 text-left place-content-between items-center">
                <h1 className="text-4xl font-bold text-primary">Featured Projects</h1>
                <a href="https://github.com/Evanm-Whogi?tab=repositories" className="text-2xl text-muted hover:text-accent flex items-center">See all projects <Icon icon="formkit:arrowright" className="size-8 pt-1" /></a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
               { visibleProjects.map((project, idx) => (
                    <Card key={project.name} className="group/card flex flex-col gap-4 shadow-md">
                        <div className="flex flex-col flex-1 min-w-0 gap-3">
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                                {project.link
                                    ? <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-2xl font-semibold hover:text-accent transition-colors w-fit">
                                        {project.name}
                                      </a>
                                    : <span className="text-2xl font-semibold">{project.name}</span>}
                                <span className="text-sm text-muted whitespace-nowrap">{project.date}</span>
                            </div>
                            <p className="text-muted leading-relaxed">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mt-auto pt-2">
                                {project.pills.map((pill) => pillIcons[pill]
                                    ? <span key={pill} tabIndex={0} className="group/pill relative rounded-full border border-borders bg-background p-1.5 outline-none transition-colors hover:border-accent focus-visible:border-accent">
                                        <Icon icon={pillIcons[pill]} className="size-5" aria-hidden />
                                        <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 scale-95 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-xs font-medium text-background opacity-0 shadow-md transition-all duration-200 ease-out after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-primary group-hover/pill:translate-y-0 group-hover/pill:scale-100 group-hover/pill:opacity-100 group-focus-visible/pill:translate-y-0 group-focus-visible/pill:scale-100 group-focus-visible/pill:opacity-100 motion-reduce:transition-none">
                                            {pill}
                                        </span>
                                      </span>
                                    : <Badge key={pill} className="bg-background border-borders text-xs font-medium text-muted">{pill}</Badge>
                                )}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => openModal(project.images, 0)}
                            aria-label={`View ${project.images.length} screenshots of ${project.name}`}
                            className="relative order-first -mx-5 -mt-5 aspect-3/1 overflow-hidden rounded-t-md border-b border-borders cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                        >
                            <Image src={project.images[0].src} alt={project.images[0].alt} width={1024} height={512} loading={idx < 2 ? "eager" : "lazy"} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.03]" />
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded bg-black/65 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                <Icon icon="material-symbols:photo-library-outline-rounded" className="size-4" />
                                {project.images.length} screenshots
                            </span>
                        </button>
                    </Card>
                ))}
                <div className="flex flex-row lg:col-span-2">
                    <Button id="showMore" onClick={() => setShowAll(!showAll)} className="bg-foreground px-2 py-1 text-2xl mx-auto">{showAll ? 'Show Less' : 'Show More'}</Button>
                </div>
            </div>
            

            {/* Image Modal */}
            {modalState.isOpen && (
                <>
                    <button onClick={closeModal} aria-label="Close" className="fixed top-4 right-4 z-999 bg-black/40 rounded-full p-2 hover:bg-black/60 transition cursor-pointer"><Icon icon="material-symbols:close" className="text-white size-6 hover:text-accent" /></button>
                    <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center" onClick={closeModal}>
                        <div className="relative w-full sm:px-4">
                            <div className="relative flex items-center justify-between">
                            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} aria-label="Previous screenshot" className="absolute left-2 z-10 rounded-full bg-black/50 p-1 text-white text-4xl sm:static sm:shrink-0 sm:bg-transparent sm:p-0 sm:px-4 sm:text-primary hover:text-accent cursor-pointer"><Icon icon="weui:arrow-outlined" className="rotate-180" /></button>
                            <Image src={modalState.images[modalState.index]?.src} alt={modalState.images[modalState.index]?.alt} width={1920} height={1080} className="w-full max-h-[80vh] object-contain sm:min-w-0 sm:flex-1 sm:rounded-lg" onClick={(e) => e.stopPropagation()}/>
                            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Next screenshot" className="absolute right-2 z-10 rounded-full bg-black/50 p-1 text-white text-4xl sm:static sm:shrink-0 sm:bg-transparent sm:p-0 sm:px-4 sm:text-primary hover:text-accent cursor-pointer"><Icon icon="weui:arrow-outlined" /></button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}
