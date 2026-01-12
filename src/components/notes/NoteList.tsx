"use client";

import { useState } from "react";
import { NoteMeta } from "@/lib/notes";
import NoteCard from "./NoteCard";
import { twMerge } from "tailwind-merge";

const categories = ["All Categories", "UI Design", "UX Research", "Process", "Branding"];

export default function NoteList({ notes }: { notes: NoteMeta[] }) {
    const [activeCategory, setActiveCategory] = useState("All Categories");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredNotes = notes.filter((note) => {
        const matchesCategory =
            activeCategory === "All Categories" || note.category === activeCategory;
        const matchesSearch =
            note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            note.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            {/* Search & Filter Area */}
            <div className="max-w-4xl mx-auto mb-16">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* SearchBar */}
                    <div className="flex-1">
                        <label className="flex flex-col w-full h-14">
                            <div className="flex w-full flex-1 items-stretch rounded-xl h-full border border-deep-teal/5 bg-white">
                                <div className="text-deep-teal/40 flex items-center justify-center pl-4">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input
                                    className="flex w-full flex-1 border-none bg-transparent focus:ring-0 text-deep-teal placeholder:text-deep-teal/40 px-4 text-base focus:outline-none"
                                    placeholder="Search notes..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </label>
                    </div>
                </div>
                <div className="flex gap-2 p-3 flex-wrap mt-2 overflow-x-auto">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={twMerge(
                                "flex h-8 shrink-0 items-center justify-center gap-x-1 rounded-full px-4 transition-colors",
                                activeCategory === cat
                                    ? "bg-deep-teal text-white"
                                    : "bg-deep-teal/5 text-deep-teal hover:bg-deep-teal/10"
                            )}
                        >
                            <span className="text-xs font-bold uppercase tracking-wider">
                                {cat}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="mb-20">
                <div className="flex items-center justify-between mb-8 border-b border-deep-teal/5 pb-4">
                    <h2 className="text-2xl font-bold text-deep-teal">Recent Notes</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredNotes.map((note) => (
                        <NoteCard key={note.slug} note={note} />
                    ))}
                    {filteredNotes.length === 0 && (
                        <p className="text-deep-teal/50 col-span-full text-center py-10">
                            No notes found matching your criteria.
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}
