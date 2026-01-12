import { Card } from "@/components/ui/Card";

export default function ServiceStats() {
    const services = [
        {
            title: "Website Design",
            count: "76+ Projects",
            icon: "monitor",
            color: "text-teal-accent",
            bg: "bg-teal-accent/20",
        },
        {
            title: "Mobile App Design",
            count: "124+ Projects",
            icon: "smartphone",
            color: "text-mustard",
            bg: "bg-mustard/20",
        },
        {
            title: "Brand Identity",
            count: "85+ Projects",
            icon: "palette",
            color: "text-coral",
            bg: "bg-coral/20",
        },
    ];

    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 px-8 py-16 md:px-20 bg-white/40">
            {/* Left: Service Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                {services.map((service) => (
                    <Card
                        key={service.title}
                        className="flex flex-col md:flex-row items-start md:items-center gap-6 group hover:-translate-y-1 transition-transform cursor-default"
                    >
                        <div
                            className={`${service.bg} ${service.color} size-14 rounded-full flex items-center justify-center`}
                        >
                            <span className="material-symbols-outlined">{service.icon}</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-deep-teal font-bold text-lg">
                                {service.title}
                            </h3>
                            <p className={`${service.color} text-sm font-medium`}>
                                {service.count}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Right: Content & Stats */}
            <div className="space-y-10">
                <div className="space-y-6">
                    <h2 className="text-deep-teal text-4xl font-black tracking-tight">
                        What do I help?
                    </h2>
                    <div className="space-y-4 text-deep-teal/70 leading-relaxed text-base">
                        <p>
                            I specialize in crafting digital experiences that bridge the gap
                            between user needs and business goals. My approach is rooted in
                            empathy and minimalist aesthetics.
                        </p>
                        <p>
                            From complex SaaS platforms to bespoke brand identities, I help
                            startups scale by delivering professional digital products that
                            are intuitive and visually compelling.
                        </p>
                    </div>
                </div>

                {/* Statistics */}
                <div className="flex flex-wrap gap-8 md:gap-16 pt-6">
                    <div className="space-y-1">
                        <p className="text-4xl font-black text-deep-teal">285+</p>
                        <p className="text-deep-teal/60 text-sm font-medium uppercase tracking-wider">
                            Projects Completed
                        </p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-4xl font-black text-deep-teal">190+</p>
                        <p className="text-deep-teal/60 text-sm font-medium uppercase tracking-wider">
                            Happy Clients
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
