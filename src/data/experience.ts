export interface ExperienceItem {
    id: string;
    company: string;
    period: string;
    roles: {
        title: string;
        description: string;
        dotColor: string; // Tailwind class for the dot
    }[];
}

export interface Testimonial {
    id: string;
    quote: string;
    name: string;
    role: string;
    image: string;
}

export const experiences: ExperienceItem[] = [
    {
        id: "self-employed",
        company: "Self-Employed",
        period: "2021 — Present",
        roles: [
            {
                title: "Visual Designer",
                description:
                    "Focusing on brand identity, visual language, and creating cohesive design systems for early-stage startups.",
                dotColor: "bg-deep-teal",
            },
            {
                title: "UI/UX Designer",
                description:
                    "Crafting seamless user journeys and high-fidelity interfaces with a focus on accessibility and user delight.",
                dotColor: "bg-orange-accent",
            },
            {
                title: "Sr. Product Designer",
                description:
                    "Leading product strategy, conducting user research, and overseeing end-to-end design execution for complex platforms.",
                dotColor: "bg-coral",
            },
        ],
    },
    {
        id: "global-solution",
        company: "Global Solution",
        period: "2019 — 2021",
        roles: [
            {
                title: "Product Designer",
                description:
                    "Collaborated with cross-functional teams to iterate on enterprise tools, improving user retention by 20%.",
                dotColor: "bg-deep-teal",
            },
        ],
    },
];

export const testimonials: Testimonial[] = [
    {
        id: "sarah",
        quote:
            "Binjan has an incredible eye for detail. The transition from wireframes to high-fidelity designs was seamless and beautiful.",
        name: "Sarah Jenkins",
        role: "Product Manager, TechStream",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
    {
        id: "david",
        quote:
            "Working with Binjan was a game changer for our brand. The visual language created truly resonates with our target audience.",
        name: "David Chen",
        role: "Founder, ArchiBuild",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    },
    {
        id: "elena",
        quote:
            "Proactive, creative, and highly professional. Binjan doesn't just design interfaces; they solve complex business problems.",
        name: "Elena Rodriguez",
        role: "UX Lead, Global Solution",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    },
];
