import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNotes, getNoteBySlug } from "@/lib/notes";
// Button import removed

export async function generateStaticParams() {
    const notes = await getAllNotes();
    return notes.map((note) => ({
        slug: note.slug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const resolvedParams = await params;
    const note = await getNoteBySlug(resolvedParams.slug);

    if (!note) {
        return {
            title: "Note Not Found",
        };
    }

    return {
        title: `${note.title} | Binjan Notes`,
        description: note.excerpt,
    };
}

export default async function NoteDetail({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const resolvedParams = await params;
    const note = await getNoteBySlug(resolvedParams.slug);

    if (!note) {
        notFound();
    }

    return (
        <article className="max-w-[1000px] mx-auto min-h-screen pb-20">
            {/* Header */}
            <header className="px-6 md:px-12 py-10 flex flex-col items-center text-center">
                <Link href="/notes" className="text-sm font-bold uppercase tracking-widest text-deep-teal/50 hover:text-deep-teal mb-6 transition-colors">
                    ← Back to Notes
                </Link>
                <span className="inline-block bg-primary/10 text-deep-teal px-3 py-1 rounded-full text-xs font-bold uppercase mb-6">
                    {note.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold text-deep-teal mb-6 leading-tight max-w-4xl">
                    {note.title}
                </h1>
                <p className="text-deep-teal/60 font-medium">
                    Published on {note.date}
                </p>
            </header>

            {/* Hero Image */}
            {note.image && (
                <div className="px-6 md:px-12 mb-16">
                    <div className="w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden relative border border-deep-teal/5 shadow-sm">
                        <Image
                            src={note.image}
                            alt={note.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="prose prose-lg prose-teal mx-auto px-6 md:px-12">
                {note.content}
            </div>

            {/* Footer CTA */}
            <div className="mt-20 border-t border-deep-teal/10 pt-10 text-center">
                <h3 className="text-2xl font-bold text-deep-teal mb-6">Enjoyed this article?</h3>
                <Link
                    href="/notes"
                    className="inline-flex items-center justify-center rounded-full font-bold transition-all focus:outline-none focus:ring-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer h-14 px-8 text-lg bg-primary text-deep-teal hover:bg-primary/80 focus:ring-primary/50"
                >
                    Read more notes
                </Link>
            </div>
        </article>
    );
}
