import type { Metadata } from "next";
import WorksHero from "@/components/works/WorksHero";
import WorksGrid from "@/components/works/WorksGrid";
import CTAStrip from "@/components/works/CTAStrip";

export const metadata: Metadata = {
    title: "Works | Binjan Portfolio",
    description: "A showcase of my latest UI/UX design projects.",
};

export default function WorksPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <div className="flex-grow px-8 md:px-16 pb-16 pt-8">
                <WorksHero />
                <WorksGrid />
            </div>
            <CTAStrip />
        </div>
    );
}
