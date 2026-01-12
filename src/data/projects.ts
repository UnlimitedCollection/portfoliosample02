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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUKAJrLKRgD9YprVEbPDMlNr2hBzL8oIpjPYPulbsf3KevlV0AFQ0pBp4_QlOA7VlxdpobkNxqRF4fKO5zLvY3np_4WiRuyArwE08JqjoMsoHbv7rsoJ7YnWGt4hlkffAdnFBXEpUx_rBZO0v96cfhFr2P6v_mMNgrbKudLVapStQXqS-jhA0nU8muBgtqRZ5k6jqWJH7txko_9AqW5rNJb_dcKA7DWaXKrhofTA_0nUhb2PTbwLN8Wirqeslg3yWjJQqsyvivXmI",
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
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUKAJrLKRgD9YprVEbPDMlNr2hBzL8oIpjPYPulbsf3KevlV0AFQ0pBp4_QlOA7VlxdpobkNxqRF4fKO5zLvY3np_4WiRuyArwE08JqjoMsoHbv7rsoJ7YnWGt4hlkffAdnFBXEpUx_rBZO0v96cfhFr2P6v_mMNgrbKudLVapStQXqS-jhA0nU8muBgtqRZ5k6jqWJH7txko_9AqW5rNJb_dcKA7DWaXKrhofTA_0nUhb2PTbwLN8Wirqeslg3yWjJQqsyvivXmI"
            }
        ]
    },
    {
        id: "agency-website",
        title: "Agency Website",
        category: "Web Design",
        subtitle: "Digital Experience",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDG0Fd7eVcW79axd1g-xZVBV8XY_UChmqwn98JV1dgxzg4sT-Cev84UAZ_zCHC2fzMMxQCgmZdt6bCdt7dxduk0b0hKnkT4CJNzKaKB3Krhxk63tq5U6an_XwjhFi-2upFvKgnA3Tc8f3YI88jfl4OF-kPyhbof-QQ-cgpPwmLYzuL3F4Ka90trQpxE9qy_oEWnbdqWLuwq1g7I0nKIniWP-tQbBo1oPaqqB-ilWE9U95pz1hNw8qQAy_i2yYtDNNrhJhZCIEbJ7-U",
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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPpsamgz8yLT-SeDHIDC2divR7otu9eqmdlAuU8Aw9oiU4eW7ktfzsJn__HKnTPiaCr1uefoE429N-SGIMiQ3R_tVgtjyg7FzTnjByGVWE-9UVoiIf6KNJQgovhrnXPrChnEbD02QI1KjWVcrA5_BJpE8QDyICK8oyJ6nbyG8iRlGzzf5L6LnMDRAG5lw6_Q8qtvG1_wtjfcpIfMRWJsDdFi0yl3fR-JPBBN98WqQ2BRd6Rh1zWWXOi5ephv7pSLM_PkknQHrsSAk",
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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIcE1okiGb5GIlfXgfpz0oSpzHF_0DvnzIw8j0GcauUUByud52U_DwPxBkpctrZtP6vrSM9jI6yxaycBrhGILYUuhfoFU7sb4bzP3Z-PkIAfq38MQsQJMKUDYzuKOkEKx6S9N4BbD48rQKA2-2MT77-PwsdssfwtQ0nr6au5StY7XCK3nMGM4gwc2nOAe2tsMghxWGp6IJtGM48BXqaJCusSz8wGs2vfKntzjZcwSkMiY6R_1YINa6Wekz7Z1RUBVrnSdr8YkJDxM",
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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwnPBJ8z80erZkvXlN_jph0Lo8YBiZzGLXH3NJQ14522m_0D3V_BmRBUwb4gyzwJsHg2NeoA95EzX-lpRURu6IPco_DVF3wAscXHEDsoJPAF8GkjwBxYGeSKfdXRImFVsD9mZtOhLH238YrYVaaupp1tMOZ-O4TEM1HuDKjZABswCi57LxfqReBHPvHKu0u68HsQk8DooPcFDYG0JNaB1fSV86Bx3ZJa-RxXh-2iHsP3KKYbxFFA4IlBVgUHw1KEc7R5vDlvf0_fGc",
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
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4wEmBk7r-10SJwYNX08zEqyBZbbaF_M8G3-Zx9px77h8sWvxDioqchpdWCnV2ukbl-v43hmXaX6KjRyylklmZvzZzAvHVq-w2h0Mc_Y4RY4TBmqjqDxC3bAl69l-TBGhO3sg7aqjT6LebBB2ZGdA4wZuPns6W6URvfVHdj_Rgs6U5xwRAjSahqKiEOYz-zSwI8KNbsXVsqHWQUQ1oxauBMaVf0YtOl44_PRd0Fj57op3A80WshUXbWh8i9G4SKKQwKB9v8gnmopg",
        color: "coral",
        client: "Pure Earth",
        role: "Creative Director",
        year: "2023",
        overview: "Packaging design for a zero-waste cosmetics line. We used earthy tones and recycled materials to communicate the brand's values.",
        sections: []
    },
];
