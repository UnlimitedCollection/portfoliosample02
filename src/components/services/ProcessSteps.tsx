export default function ProcessSteps() {
    const steps = [
        {
            number: "01",
            icon: "search",
            title: "Discover",
            desc: "Defining project goals, identifying target audience, and mapping constraints.",
            hoverColor: "group-hover:text-primary/30",
        },
        {
            number: "02",
            icon: "pen_size_2",
            title: "Design",
            desc: "Translating concepts from low-fidelity wireframes into polished, high-fidelity UI.",
            hoverColor: "group-hover:text-mustard/30",
        },
        {
            number: "03",
            icon: "rocket_launch",
            title: "Deliver",
            desc: "Seamless asset handoff and ongoing support to ensure perfect implementation.",
            hoverColor: "group-hover:text-coral/30",
        },
    ];

    return (
        <section className="mb-10 px-6 md:px-12">
            <h2 className="text-deep-teal text-3xl font-black mb-8">My Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-deep-teal/10 rounded-xl overflow-hidden bg-white/50">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className={`p-8 ${index < steps.length - 1 ? "border-b md:border-b-0 md:border-r" : ""
                            } border-deep-teal/10 relative group hover:bg-white transition-colors cursor-default`}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className={`text-4xl font-black text-deep-teal/10 ${step.hoverColor} transition-colors`}
                            >
                                {step.number}
                            </span>
                            <span className="material-symbols-outlined text-deep-teal/40">
                                {step.icon}
                            </span>
                        </div>
                        <h4 className="text-deep-teal text-lg font-bold mb-2">
                            {step.title}
                        </h4>
                        <p className="text-deep-teal/60 text-sm leading-relaxed">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
