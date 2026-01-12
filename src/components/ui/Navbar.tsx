import Link from "next/link";

export default function Navbar() {
    return (
        <header className="flex items-center justify-between px-8 py-6 md:px-12 border-b border-gray-100/50">
            <div className="flex items-center gap-2">
                <Link href="/" className="font-script text-4xl text-deep-teal">
                    Binjan
                </Link>
            </div>
            <nav className="hidden md:flex items-center gap-10">
                <Link
                    href="/services"
                    className="text-deep-teal/70 hover:text-deep-teal font-medium text-sm transition-colors"
                >
                    Services
                </Link>
                <Link
                    href="/works"
                    className="text-deep-teal/70 hover:text-deep-teal font-medium text-sm transition-colors"
                >
                    Works
                </Link>
                <Link
                    href="/notes"
                    className="text-deep-teal/70 hover:text-deep-teal font-medium text-sm transition-colors"
                >
                    Notes
                </Link>
                <Link
                    href="/experience"
                    className="text-deep-teal/70 hover:text-deep-teal font-medium text-sm transition-colors"
                >
                    Experience
                </Link>
            </nav>
            <div className="flex items-center gap-4">
                <span className="hidden sm:block text-deep-teal font-bold text-sm">
                    +1 (555) 012-3456
                </span>
                <button className="bg-primary hover:bg-primary/80 text-deep-teal size-10 flex items-center justify-center rounded-full transition-all cursor-pointer">
                    <span className="material-symbols-outlined text-[20px]">call</span>
                </button>
            </div>
        </header>
    );
}
