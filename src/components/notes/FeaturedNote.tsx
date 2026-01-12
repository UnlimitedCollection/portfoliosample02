import Link from "next/link";
import { NoteMeta } from "@/lib/notes";
import Image from "next/image";

export default function FeaturedNote({ note }: { note: NoteMeta }) {
    return (
        <Link href={`/notes/${note.slug}`} className="group block col-span-12 lg:col-span-8 h-full">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-deep-teal/5 flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 relative bg-deep-teal/5 min-h-[250px] md:min-h-0">
                    {note.image && (
                        <Image
                            src={note.image}
                            alt={note.title}
                            fill
                            className="object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-500"
                        />
                    )}
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-primary/20 text-deep-teal px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter">
                            Featured
                        </span>
                        <span className="text-deep-teal/50 text-xs font-medium">
                            5 min read
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-deep-teal mb-4 leading-tight group-hover:text-primary transition-colors">
                        {note.title}
                    </h3>
                    <p className="text-deep-teal/70 text-base mb-6 line-clamp-3">
                        {note.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-deep-teal font-bold text-sm">
                        Read More
                        <span className="material-symbols-outlined text-[18px]">
                            arrow_forward
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
