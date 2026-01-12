import type { Metadata } from "next";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import Testimonials from "@/components/experience/Testimonials";
import ContactFooter from "@/components/experience/ContactFooter";

export const metadata: Metadata = {
    title: "Experience & Contact | Binjan Portfolio",
    description: "My professional journey, testimonials, and contact information.",
};

export default function ExperiencePage() {
    return (
        <div className="flex flex-col min-h-screen">
            <div className="px-8 md:px-20 py-12 flex-1">
                <ExperienceTimeline />
                <Testimonials />
                <ContactFooter />
            </div>
        </div>
    );
}
