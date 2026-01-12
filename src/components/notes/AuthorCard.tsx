import Image from "next/image";

export default function AuthorCard() {
    return (
        <aside className="col-span-12 lg:col-span-4">
            <div className="bg-white rounded-xl p-8 border border-deep-teal/5 shadow-sm h-full flex flex-col items-center text-center">
                <div className="size-20 rounded-full bg-mustard/20 p-1 mb-4 overflow-hidden relative">
                    <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZXHi4UFMBn8lIiyqbjYJpqOcQezKWZ_yYgoEvvafdaV_pIlZHfEmB8bLWsRkT0yPmqRksCr7iyWomFICTjzNkJOiAoCoV1KWyXcsFu6xKe3h3vnRCmQLj2c9lS2zRKnAJ3V4Xqo0_fZsElZ8EuCPF3Ylwp7hm-BXinZYmdxIx0c83BsLj_IZF3N3fpgY6-sITtJupoNL1LGkAxdvntBDlZqhm-CSpyEr4KG2L322bvHkFNwLDZbOyANbzqkdOPGR0gm22ifvDlMs"
                        alt="Binjan"
                        fill
                        className="object-cover rounded-full"
                    />
                </div>
                <h4 className="text-xl font-bold text-deep-teal mb-2">About Binjan</h4>
                <p className="text-deep-teal/70 text-sm mb-8 leading-relaxed">
                    A product designer obsessed with details and human behavior. Crafting digital experiences from London.
                </p>
                <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-deep-teal/5">
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-mustard">285+</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-deep-teal/40">
                            Projects
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold text-mustard">190+</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-deep-teal/40">
                            Happy Clients
                        </span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
