export default function ContactFooter() {
    return (
        <footer className="bg-deep-teal text-cream p-12 md:p-20 -mx-8 md:-mx-20 -mb-12 mt-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left CTA */}
                <div className="flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        Let’s make something amazing together
                    </h2>
                    <a
                        href="mailto:hello@binjan.com"
                        className="text-2xl md:text-3xl text-coral font-bold inline-block border-b-4 border-coral pb-1 hover:text-coral/80 hover:border-coral/80 transition-all w-fit"
                    >
                        Start by saying hi
                    </a>
                </div>

                {/* Right Info */}
                <div className="flex flex-col justify-center space-y-12">
                    <div>
                        <h3 className="text-cream/50 uppercase tracking-widest text-xs font-bold mb-6">
                            Information
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-coral">
                                    alternate_email
                                </span>
                                <p className="text-xl font-medium">hello@binjan.com</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-coral">
                                    call
                                </span>
                                <p className="text-xl font-medium">+1 (555) 000-9988</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-coral">
                                    location_on
                                </span>
                                <p className="text-xl font-medium">Brooklyn, New York</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        {["public", "brand_awareness", "photo_camera"].map((icon) => (
                            <a
                                key={icon}
                                href="#"
                                className="size-12 rounded-full border border-cream/20 flex items-center justify-center hover:bg-cream hover:text-deep-teal transition-all"
                            >
                                <span className="material-symbols-outlined">{icon}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-cream/40 text-sm">
                <p>© 2024 Binjan Studio. All rights reserved.</p>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-cream transition-colors">
                        Privacy Policy
                    </a>
                    <a href="#" className="hover:text-cream transition-colors">
                        Terms of Service
                    </a>
                </div>
            </div>
        </footer>
    );
}
