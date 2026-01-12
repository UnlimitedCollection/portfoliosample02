import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";
import FeaturedNote from "@/components/notes/FeaturedNote";
import AuthorCard from "@/components/notes/AuthorCard";
import NoteList from "@/components/notes/NoteList";

export const metadata: Metadata = {
    title: "Notes | Binjan Portfolio",
    description: "Reflections on design, process, and the industry.",
};

export default async function NotesPage() {
    const notes = await getAllNotes();
    const featuredNote = notes.find((note) => note.featured) || notes[0];
    const otherNotes = notes.filter((note) => note.slug !== featuredNote?.slug);

    return (
        <div className="flex flex-col min-h-screen px-6 md:px-12 py-10">
            {/* Hero: Headline & Subtext */}
            <div className="max-w-3xl mx-auto text-center mb-12">
                <h1 className="text-deep-teal tracking-tight text-[48px] md:text-[64px] font-bold leading-tight pb-3">Notes</h1>
                <p className="text-deep-teal/70 text-lg md:text-xl font-normal leading-relaxed">Reflections on design, process, and the industry.</p>
            </div>

            {/* Featured Section */}
            {featuredNote && (
                <div className="grid grid-cols-12 gap-8 mb-20">
                    <FeaturedNote note={featuredNote} />
                    <AuthorCard />
                </div>
            )}

            {/* List Section */}
            <NoteList notes={otherNotes} />
        </div>
    );
}
