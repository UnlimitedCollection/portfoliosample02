import { Button } from "@/components/ui/Button";

export default function CTAStrip() {
    return (
        <footer className="px-8 md:px-16 py-12 bg-deep-teal/5 border-t border-deep-teal/5 mt-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h2 className="text-deep-teal text-3xl font-black mb-2 tracking-tight">
                        Let’s make something amazing together
                    </h2>
                    <p className="text-deep-teal/60 font-medium">
                        Have a project in mind? I'm available for new collaborations.
                    </p>
                </div>
                <Button size="lg" className="shadow-xl">
                    Start by saying hi
                </Button>
            </div>
        </footer>
    );
}
