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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZGzLy7ubRpfCZPHNhlPxsc6qe8jUlYorKg2qe5Ytilx_SEdMeE4_LMF5tK3mlrue2yaH1jtn2Iwkx7uX7DFFxD6pCzWr-qkyrxfRDBfulC55w7whxszBzveMd_AmTAqyRqPi-wXTg563ZXqS09UguBExlFSbaVfJj0-j_DHSUfqQE2AziuSbr_gkIooPClfGYVoOuqpELE4HZT8sD2IS2-gfNswClD9GyLxXNlPiAm4iCXpiOXuwAQGZbgpGvtn6JgXTuI3XysaQ",
    },
    {
        id: "david",
        quote:
            "Working with Binjan was a game changer for our brand. The visual language created truly resonates with our target audience.",
        name: "David Chen",
        role: "Founder, ArchiBuild",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1G3Sl1kztZjDvyBKOttuoldzVPlzXg-68HNrlCS7UEUtyAH5EqgyQGdQMxTWdKxT145MHq5mFiXZLRPwvt9h7KErp0R7ntYcIup7WIb7WUFQ0yLZmTUdEJ6urLo_IgVsdjg_cNG_9KfTzSi9q2oxQgpPpfAMBloHOGMtQ2UkWOL-fnlmoGTf-DItYE0UOEyH2McmFRP2v3UP57XBlKyQCLx2J1yOZTVwK6CdDQoT4E-L9kIcFNfciwzCCHiSMFuUeUqzxsEAZX8c",
    },
    {
        id: "elena",
        quote:
            "Proactive, creative, and highly professional. Binjan doesn't just design interfaces; they solve complex business problems.",
        name: "Elena Rodriguez",
        role: "UX Lead, Global Solution",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKZoCjKLB45Buy_jmV7fdgjEqj3WIiHu6YjV2i0BxDuZDlf2kaxlZ88SXxYqnf8jbRVy6xg5bNpnyPJviZkVg4eWPrnXc4akSBanQU3BnMTyyY9PEMVFcmagKfFXFjG0LqngTDtl5hAWwYXTAxRc6NHNVb9PtjJva6FriX7IvnDblZvz-IpIwj5TEDJCl9V2f2hn0_89mOLr2-JQaLuguDb4wPAjyuLjKcGq7L75xdrqKZYQ1tC91cVp-AFx6yqJRfanqpfm3XxhQ",
    },
];
