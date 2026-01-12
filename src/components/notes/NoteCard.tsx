import Link from "next/link";
import { NoteMeta } from "@/lib/notes";

const categoryColors: Record<string, string> = {
    "UI Design": "bg-primary/20 text-deep-teal",
    "UX Research": "bg-white/10 text-white", // Adjusted for dark/light context if needed, sticking to design ref
    "Process": "bg-mustard/20 text-deep-teal",
    "Typography": "bg-coral/20 text-deep-teal",
    "Branding": "bg-mustard/20 text-deep-teal",
    "UX Strategy": "bg-primary/20 text-deep-teal",
};

export default function NoteCard({ note }: { note: NoteMeta }) {
    const categoryColor = categoryColors[note.category] || "bg-gray-100 text-gray-800";

    return (
        <Link href={`/notes/${note.slug}`} className="group block h-full">
            <div className="bg-white rounded-xl p-6 border border-deep-teal/5 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                <span
                    className={`inline-block ${categoryColor} px-3 py-1 rounded-full text-[10px] font-bold uppercase mb-4 self-start`}
                >
                    {note.category}
                </span>
                <h4 className="text-xl font-bold text-deep-teal mb-4 group-hover:text-primary transition-colors">
                    {note.title}
                </h4>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-deep-teal/50">{note.date}</span>
                    <span className="material-symbols-outlined text-deep-teal/20 group-hover:text-primary transition-colors">
                        arrow_right_alt
                    </span>
                </div>
            </div>
        </Link>
    );
}
