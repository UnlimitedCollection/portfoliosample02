"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className="flex items-center justify-between px-8 py-6 md:px-12 border-b border-gray-100/50 relative z-50 bg-cream">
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
                    <Link href="mailto:hello@binjan.com" className="hidden md:block">
                        <Button>Get in touch</Button>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden size-10 flex items-center justify-center rounded-full bg-deep-teal text-white"
                    >
                        <span className="material-symbols-outlined">
                            {isMenuOpen ? "close" : "menu"}
                        </span>
                    </button>

                    {/* Keep call button for desktop if desired or valid */}
                    <Link href="tel:+15550123456" className="hidden md:flex bg-primary hover:bg-primary/80 text-deep-teal size-10 items-center justify-center rounded-full transition-all cursor-pointer">
                        <span className="material-symbols-outlined text-[20px]">call</span>
                    </Link>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-cream pt-32 px-8 md:hidden flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-200 h-screen overflow-y-auto">
                    <nav className="flex flex-col gap-6 text-2xl font-bold text-deep-teal">
                        <Link href="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
                        <Link href="/works" onClick={() => setIsMenuOpen(false)}>Works</Link>
                        <Link href="/notes" onClick={() => setIsMenuOpen(false)}>Notes</Link>
                        <Link href="/experience" onClick={() => setIsMenuOpen(false)}>Experience</Link>
                    </nav>
                    <div className="flex flex-col gap-4 mt-4">
                        <Link
                            href="mailto:hello@binjan.com"
                            className="w-full text-lg h-14 inline-flex items-center justify-center rounded-full font-bold bg-primary text-deep-teal hover:bg-primary/80 transition-all font-display"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Get in touch
                        </Link>
                        <Link
                            href="tel:+15550123456"
                            className="w-full h-14 rounded-full border border-deep-teal text-deep-teal font-bold flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">call</span>
                            Call Us
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
