import type { Metadata } from "next";
import ServiceHero from "@/components/services/ServiceHero";
import ServicePricing from "@/components/services/ServicePricing";
import ProcessSteps from "@/components/services/ProcessSteps";

export const metadata: Metadata = {
    title: "Services | Binjan Portfolio",
    description: "Web Design, Mobile App Design, and Brand Identity services.",
};

export default function ServicesPage() {
    return (
        <div className="flex flex-col">
            <ServiceHero />
            <ServicePricing />
            <ProcessSteps />
        </div>
    );
}
