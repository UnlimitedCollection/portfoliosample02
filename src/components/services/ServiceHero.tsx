import Image from "next/image";
import { Button } from "@/components/ui/Button";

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
                    <Button variant="secondary" size="lg" className="gap-2">
                        Contact Me
                        <span className="material-symbols-outlined text-sm">
                            arrow_forward
                        </span>
                    </Button>
                </div>
            </div>
            <div className="relative">
                <div className="relative size-40 md:size-56 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <div className="absolute inset-0 bg-deep-teal rounded-full -z-10 opacity-30 scale-110 blur-xl"></div>
                    <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZXHi4UFMBn8lIiyqbjYJpqOcQezKWZ_yYgoEvvafdaV_pIlZHfEmB8bLWsRkT0yPmqRksCr7iyWomFICTjzNkJOiAoCoV1KWyXcsFu6xKe3h3vnRCmQLj2c9lS2zRKnAJ3V4Xqo0_fZsElZ8EuCPF3Ylwp7hm-BXinZYmdxIx0c83BsLj_IZF3N3fpgY6-sITtJupoNL1LGkAxdvntBDlZqhm-CSpyEr4KG2L322bvHkFNwLDZbOyANbzqkdOPGR0gm22ifvDlMs"
                        alt="Professional portrait of Binjan"
                        fill
                        className="object-cover"
                    />
                </div>
                {/* Brush stroke effect simulation using pseudo-element style div */}
                <div className="absolute -bottom-1 -right-1 size-full border-4 border-deep-teal/20 rounded-full -z-10 scale-105"></div>
            </div>
        </section>
    );
}
