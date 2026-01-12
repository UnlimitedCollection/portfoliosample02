import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import CTAStrip from "@/components/works/CTAStrip";

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.id,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const resolvedParams = await params;
    const project = projects.find((p) => p.id === resolvedParams.slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | Binjan Portfolio`,
        description: project.overview,
    };
}

export default async function ProjectDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const resolvedParams = await params;
    const project = projects.find((p) => p.id === resolvedParams.slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen bg-background-light">
            <main className="max-w-[1440px] mx-auto w-full bg-cream rounded-xl overflow-hidden shadow-2xl pb-16">
                {/* Project Header */}
                <section className="px-8 md:px-16 py-10">
                    <h1 className="text-3xl font-bold tracking-tight text-deep-teal script-logo">
                        Binjan <span className="text-sm font-normal font-sans opacity-50 ml-2">/ Case Study</span>
                    </h1>
                </section>

                {/* Hero Section */}
                <section className="px-8 md:px-16 pb-16">
                    <div className="w-full aspect-[21/9] rounded-lg overflow-hidden mb-12 bg-deep-teal/5 relative">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                    <div className="max-w-4xl">
                        <h1 className="text-5xl md:text-7xl font-bold text-deep-teal leading-tight">
                            {project.title}
                        </h1>
                        <p className="text-xl text-deep-teal/60 mt-4 font-medium">{project.subtitle}</p>
                    </div>
                </section>

                {/* Project Meta Bar */}
                <section className="border-y border-deep-teal/10 px-8 md:px-16 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-deep-teal/60 mb-1">
                                Role
                            </p>
                            <p className="font-semibold text-lg text-deep-teal">
                                {project.role}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-deep-teal/60 mb-1">
                                Year
                            </p>
                            <p className="font-semibold text-lg text-deep-teal">
                                {project.year}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-deep-teal/60 mb-1">
                                Category
                            </p>
                            <p className="font-semibold text-lg text-deep-teal">
                                {project.category}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-deep-teal/60 mb-1">
                                Client
                            </p>
                            <p className="font-semibold text-lg text-deep-teal">
                                {project.client}
                            </p>
                        </div>
                    </div>
                </section>

                {/* The Challenge / Overview */}
                <section className="px-8 md:px-16 py-24">
                    <div className="grid md:grid-cols-12 gap-12">
                        <div className="md:col-span-4">
                            <h2 className="text-3xl font-bold text-deep-teal">Overview</h2>
                        </div>
                        <div className="md:col-span-8 text-deep-teal/80 leading-relaxed text-lg">
                            <p>{project.overview}</p>
                        </div>
                    </div>
                </section>

                {/* Dynamic Sections */}
                {project.sections.map((section, index) => (
                    <div key={index}>
                        <section className="px-8 md:px-16 py-12">
                            <div className="grid md:grid-cols-12 gap-12">
                                <div className="md:col-span-4">
                                    <h2 className="text-3xl font-bold text-deep-teal">{section.title}</h2>
                                </div>
                                <div className="md:col-span-8 text-deep-teal/80 leading-relaxed text-lg space-y-8">
                                    <p>{section.content}</p>
                                </div>
                            </div>
                        </section>

                        {/* Optional Section Image */}
                        {section.image && (
                            <section className="px-8 md:px-16 pb-24">
                                <div className="w-full aspect-video rounded-lg overflow-hidden bg-deep-teal/5 relative border border-deep-teal/10">
                                    <Image
                                        src={section.image}
                                        alt={section.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </section>
                        )}
                    </div>
                ))}

                {/* Navigation */}
                <section className="px-8 md:px-16 py-24 border-t border-deep-teal/5">
                    <div className="flex justify-between items-center w-full">
                        {/* Previous Project */}
                        {(() => {
                            const currentIndex = projects.findIndex(p => p.id === project.id);
                            const prevProject = projects[currentIndex - 1] || projects[projects.length - 1]; // Cycle to last if first
                            return (
                                <a
                                    href={`/works/${prevProject.id}`}
                                    className="inline-flex items-center justify-center rounded-full font-bold transition-all focus:outline-none focus:ring-2 cursor-pointer h-11 px-6 text-base text-deep-teal hover:bg-deep-teal/10 focus:ring-deep-teal/50 opacity-50 hover:opacity-100 group"
                                >
                                    ← <span className="hidden md:inline ml-2">{prevProject.title}</span>
                                </a>
                            );
                        })()}

                        <a href="/works" className="text-sm font-bold tracking-widest uppercase opacity-30 hover:opacity-100 transition-opacity">
                            View Grid
                        </a>

                        {/* Next Project */}
                        {(() => {
                            const currentIndex = projects.findIndex(p => p.id === project.id);
                            const nextProject = projects[currentIndex + 1] || projects[0]; // Cycle to first if last
                            return (
                                <a
                                    href={`/works/${nextProject.id}`}
                                    className="inline-flex items-center justify-center rounded-full font-bold transition-all focus:outline-none focus:ring-2 cursor-pointer h-11 px-6 text-base text-deep-teal hover:bg-deep-teal/10 focus:ring-deep-teal/50 opacity-50 hover:opacity-100 group"
                                >
                                    <span className="hidden md:inline mr-2">{nextProject.title}</span> →
                                </a>
                            );
                        })()}
                    </div>
                </section>
            </main>
            <CTAStrip />
        </div>
    );
}
