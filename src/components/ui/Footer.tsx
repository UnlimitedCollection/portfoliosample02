import Link from "next/link";

export default function Footer() {
    return (
        <footer className="mt-auto px-12 py-10 border-t border-gray-100/50 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-deep-teal/50 text-sm">
                © {new Date().getFullYear()} Binjan Portfolio. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
                <Link
                    href="#"
                    className="text-deep-teal/70 hover:text-deep-teal text-xs font-bold uppercase tracking-widest transition-colors"
                >
                    LinkedIn
                </Link>
                <Link
                    href="#"
                    className="text-deep-teal/70 hover:text-deep-teal text-xs font-bold uppercase tracking-widest transition-colors"
                >
                    Dribbble
                </Link>
                <Link
                    href="#"
                    className="text-deep-teal/70 hover:text-deep-teal text-xs font-bold uppercase tracking-widest transition-colors"
                >
                    Behance
                </Link>
            </div>
        </footer>
    );
}
