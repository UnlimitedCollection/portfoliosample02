import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function Hero() {
    return (
        <section className="flex flex-col lg:flex-row items-center gap-12 px-8 py-12 md:px-20 md:py-16">
            <div className="flex-1 space-y-8">
                <div className="space-y-4">
                    <h2 className="text-deep-teal text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                        Hey There, I'm Binjan
                    </h2>
                    <p className="text-deep-teal/80 text-lg md:text-xl max-w-md font-normal leading-relaxed">
                        I design beautifully simple things and I love what I do.
                    </p>
                </div>
                <Button variant="coral" size="lg" className="gap-2">
                    hi@binjan.design
                </Button>
            </div>
            <div className="flex-1 relative flex justify-center lg:justify-end">
                {/* Badge */}
                <div className="absolute top-4 -left-4 lg:left-12 z-20 bg-primary p-4 rounded-full shadow-lg border-4 border-cream animate-pulse">
                    <div className="flex flex-col items-center justify-center text-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-deep-teal">
                            Certified Professional
                        </span>
                        <span className="text-xs font-bold text-deep-teal">
                            UI/UX Designer
                        </span>
                    </div>
                </div>
                {/* Portrait Container */}
                <div className="relative w-full max-w-[420px] aspect-[4/5]">
                    {/* Brush Graphic */}
                    <div
                        className="absolute inset-0 bg-teal-accent rounded-xl -rotate-3 opacity-90"
                        style={{
                            clipPath: "polygon(10% 0, 100% 0%, 90% 100%, 0% 100%)",
                        }}
                    ></div>
                    {/* Image */}
                    <div className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl translate-x-4 -translate-y-4 relative">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC6_urc63KQZv4jErZlKDgjIRSLDb17Pi5BCRoA0j-oMq7krwJQuQZTXXZgqMUoc49oz9pty5lQHce4N7trCQezMnA1TGv4K19h4V0h7LWIYHQo3SDBNkWuel0m32CSVbJOP7xDE1ytgX-VbLWzaPKk5BfbvMnjFTA1VkERF4I8ZRdy087PG-ug1Tw9xip5Po79-m6Gb1rR0g7MFVBulNcOPTQ8w299DG7oeUIqmZ6ECHITWvbasw4ChkoiIj3BkhZscxq8wzV2yE"
                            alt="Portrait of Binjan"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
