import { Button } from "@/components/ui/Button";
import Link from "next/link";

const services = [
    {
        title: "Website Design",
        price: "$1,200",
        icon: "language",
        accent: "primary",
        tag: "Web",
        features: [
            "Landing pages",
            "Marketing websites",
            "Design systems",
            "Responsive layouts",
        ],
        buttonText: "View case studies",
        link: "/works?filter=Web Design",
        colors: {
            bg: "bg-primary/20",
            text: "text-deep-teal",
            tagBg: "bg-primary/10",
            tagText: "text-deep-teal",
            btnBorder: "border-primary/20",
            btnHover: "hover:bg-primary/5",
            icon: "text-primary"
        }
    },
    {
        title: "Mobile App Design",
        price: "$2,000",
        icon: "smartphone",
        accent: "mustard",
        tag: "Mobile",
        features: ["iOS/Android UI", "UX flows", "Wireframes", "Prototypes"],
        buttonText: "See app work",
        link: "/works?filter=App Design",
        colors: {
            bg: "bg-mustard/20",
            text: "text-mustard",
            tagBg: "bg-mustard/10",
            tagText: "text-mustard",
            btnBorder: "border-mustard/20",
            btnHover: "hover:bg-mustard/5",
            icon: "text-mustard"
        }
    },
    {
        title: "Brand Identity",
        price: "$1,500",
        icon: "draw",
        accent: "coral",
        tag: "Branding",
        features: ["Logo + marks", "Color + type", "Guidelines", "Social templates"],
        buttonText: "Explore branding",
        link: "/works?filter=Branding",
        colors: {
            bg: "bg-coral/20",
            text: "text-coral",
            tagBg: "bg-coral/10",
            tagText: "text-coral",
            btnBorder: "border-coral/20",
            btnHover: "hover:bg-coral/5",
            icon: "text-coral"
        }
    },
];

export default function ServicePricing() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 px-6 md:px-12">
            {services.map((service, index) => (
                <div
                    key={index}
                    className="bg-white p-8 rounded-xl shadow-sm border border-deep-teal/5 flex flex-col gap-6 hover:shadow-md transition-shadow"
                >
                    <div className="flex justify-between items-start">
                        <div className={`size-14 rounded-full ${service.colors.bg} flex items-center justify-center ${service.colors.text}`}>
                            <span className="material-symbols-outlined text-3xl">
                                {service.icon}
                            </span>
                        </div>
                        <span className={`text-[10px] uppercase tracking-widest font-black ${service.colors.tagBg} px-2 py-1 rounded ${service.colors.tagText}`}>
                            {service.tag}
                        </span>
                    </div>
                    <div>
                        <h3 className="text-deep-teal text-xl font-black mb-1">
                            {service.title}
                        </h3>
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black text-deep-teal">
                                {service.price}
                            </span>
                            <span className="text-sm font-bold text-deep-teal/50">
                                starting at
                            </span>
                        </div>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {service.features.map((feature, i) => (
                            <li
                                key={i}
                                className="flex items-center gap-3 text-sm font-medium text-deep-teal/80"
                            >
                                <span className={`material-symbols-outlined ${service.colors.icon} text-lg`}>
                                    check_circle
                                </span>
                                {feature}
                            </li>
                        ))}
                    </ul>
                    <Link href={service.link!} className={`mt-auto w-full py-3 rounded-lg border-2 ${service.colors.btnBorder} text-deep-teal text-sm font-bold ${service.colors.btnHover} transition-colors cursor-pointer text-center block`}>
                        {service.buttonText}
                    </Link>
                </div>
            ))}
        </section>
    );
}
