import { experiences } from "@/data/experience";

export default function ExperienceTimeline() {
    return (
        <section className="mb-24">
            <div className="flex flex-col mb-10">
                <h2 className="text-deep-teal text-4xl font-bold tracking-tight mb-2">
                    My Work Experience
                </h2>
                <div className="w-20 h-1 bg-coral rounded-full"></div>
            </div>

            {/* Timeline Layout */}
            <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-x-12 relative">
                {experiences.map((exp, index) => (
                    <div key={exp.id} className="contents group">
                        {/* Company Info (Left Column) */}
                        <div className={`pb-12 ${index === 0 ? "pt-0" : "pt-12"
                            } border-b border-deep-teal/10`}>
                            <p className="text-deep-teal text-xl font-bold">{exp.company}</p>
                            <p className="text-deep-teal/50 font-medium">{exp.period}</p>
                        </div>

                        {/* Roles Info (Right Column) */}
                        <div className={`pb-12 ${index === 0 ? "pt-0" : "pt-12"
                            } border-b border-deep-teal/10 space-y-8`}>
                            {exp.roles.map((role, roleIndex) => (
                                <div key={roleIndex} className="flex gap-4">
                                    <div
                                        className={`mt-1.5 size-3 ${role.dotColor} rounded-full shrink-0 shadow-[0_0_0_4px_rgba(24,69,71,0.05)]`}
                                    ></div>
                                    <div>
                                        <h3 className="text-deep-teal text-lg font-bold leading-tight">
                                            {role.title}
                                        </h3>
                                        <p className="text-deep-teal/60 text-base max-w-xl mt-1 leading-relaxed">
                                            {role.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
