import Card from "@/components/ui/Card"
import experience from "@/data/workExperience.json"

export default function WorkExperience() {
    return (
        <section id="experience" className="container mx-auto text-primary mb-12 scroll-mt-20">
            <h1 className="text-4xl font-bold text-primary text-left pb-4">Work Experience</h1>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experience.map((job) => (
                    <li key={job.company}>
                        <Card className="flex flex-col gap-1 shadow-md h-full">
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                                <h2 className="text-2xl font-semibold">{job.position}</h2>
                                <span className="text-sm text-muted whitespace-nowrap tabular-nums">{job.date}</span>
                            </div>
                            {job.link
                                ? <a href={job.link} target="_blank" rel="noopener noreferrer" className="w-fit text-lg text-muted underline underline-offset-4 hover:text-accent transition-colors">
                                    {job.company}
                                  </a>
                                : <span className="text-lg text-muted">{job.company}</span>}
                            <p className="text-muted leading-relaxed">{job.description}</p>
                        </Card>
                    </li>
                ))}
            </ol>
        </section>
    )
}
