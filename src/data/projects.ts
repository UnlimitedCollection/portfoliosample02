export type ProjectCategory = "All" | "App Design" | "Web Design" | "Branding";

export interface ProjectSection {
    title: string;
    content: string;
    image?: string;
}

export interface Project {
    id: string;
    title: string;
    category: ProjectCategory;
    subtitle: string;
    image: string;
    color: string; // Tailwind color class for bg/text accents
    client: string;
    role: string;
    year: string;
    overview: string;
    sections: ProjectSection[];
}

export const projects: Project[] = [
    {
        id: "food-delivery",
        title: "Food Delivery App",
        category: "App Design",
        subtitle: "Mobile UI/UX",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1600&auto=format&fit=crop",
        color: "orange-accent", // Custom color defined in globals/tailwind
        client: "YumExpress",
        role: "Lead Product Designer",
        year: "2023",
        overview: "YumExpress is a food delivery platform connecting local chefs with hungry customers. The goal was to create an intuitive ordering experience that feels personal and appetizing while managing complex logistics.",
        sections: [
            {
                title: "The Problem",
                content: "Users were frustrated with complex checkout flows and unclear delivery tracking. The existing app had a high drop-off rate at the payment step."
            },
            {
                title: "The Solution",
                content: "We redesigned the ordering flow to be linear and transparent. By introducing a 'Quick Order' feature and real-time map tracking, we reduced friction and improved trust.",
                image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1600&auto=format&fit=crop"
            }
        ]
    },
    {
        id: "agency-website",
        title: "Agency Website",
        category: "Web Design",
        subtitle: "Digital Experience",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop",
        color: "primary",
        client: "Elevate Digital",
        role: "UI/UX Designer",
        year: "2024",
        overview: "Elevate Digital needed a website that reflected their modern, data-driven approach. We built a high-performance site with WebGL interactions to showcase their technical prowess.",
        sections: [
            {
                title: "The Challenge",
                content: "The agency wanted to stand out in a crowded market without sacrificing SEO performance for flashiness."
            }
        ]
    },
    {
        id: "brand-identity",
        title: "Brand Identity",
        category: "Branding",
        subtitle: "Visual Guidelines",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1600&auto=format&fit=crop",
        color: "coral",
        client: "North Star",
        role: "Brand Designer",
        year: "2023",
        overview: "North Star needed a rebrand to appeal to a younger demographic. We developed a vibrant visual identity system that spans digital and physical touchpoints.",
        sections: []
    },
    {
        id: "fintech-app",
        title: "Zen Finance",
        category: "App Design",
        subtitle: "Dashboard Design",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
        color: "orange-accent",
        client: "ZenFi",
        role: "Product Designer",
        year: "2024",
        overview: "Zen Finance simplifies personal wealth management. The dashboard aggregates accounts and provides AI-driven insights.",
        sections: []
    },
    {
        id: "ecommerce-web",
        title: "Minimalist Shop",
        category: "Web Design",
        subtitle: "Web E-Commerce",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
        color: "primary",
        client: "Basic Goods",
        role: "Web Designer",
        year: "2023",
        overview: "A clean, distraction-free shopping experience for a sustainable clothing brand. Focus is on product photography and simple typography.",
        sections: []
    },
    {
        id: "eco-cosmetics",
        title: "Eco Cosmetics",
        category: "Branding",
        subtitle: "Package Branding",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1600&auto=format&fit=crop",
        color: "coral",
        client: "Pure Earth",
        role: "Creative Director",
        year: "2023",
        overview: "Packaging design for a zero-waste cosmetics line. We used earthy tones and recycled materials to communicate the brand's values.",
        sections: []
    },
];
