import { testimonials } from "@/data/experience";
import Image from "next/image";

export default function Testimonials() {
    return (
        <section className="mb-24">
            <h2 className="text-deep-teal text-[22px] font-bold leading-tight tracking-[-0.015em] mb-8">
                People talk about us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="bg-white p-8 rounded-xl shadow-sm border border-deep-teal/5 flex flex-col justify-between hover:shadow-md transition-shadow"
                    >
                        <p className="text-deep-teal/80 italic text-base leading-relaxed mb-8">
                            "{testimonial.quote}"
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="relative size-10 rounded-full overflow-hidden">
                                <Image
                                    src={testimonial.image}
                                    alt={`Profile of ${testimonial.name}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <p className="text-deep-teal font-bold text-sm">
                                    {testimonial.name}
                                </p>
                                <p className="text-deep-teal/50 text-xs">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
