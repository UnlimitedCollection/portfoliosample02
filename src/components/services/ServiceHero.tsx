import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ServiceHero() {
    return (
        <section className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16 px-6 md:px-12 py-10">
            <div className="flex flex-col gap-4 max-w-lg">
                <h1 className="text-deep-teal text-5xl md:text-7xl font-black leading-tight tracking-[-0.033em]">
                    Services
                </h1>
                <p className="text-deep-teal/70 text-lg md:text-xl font-medium leading-relaxed">
                    What I can do to help your product and brand.
                </p>
                <div className="mt-4">
                    <Link href="mailto:hello@binjan.com">
                        <Button variant="secondary" size="lg" className="gap-2">
                            Contact Me
                            <span className="material-symbols-outlined text-sm">
                                arrow_forward
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
            {/* Image removed as per user request */}
        </section>
    );
}
