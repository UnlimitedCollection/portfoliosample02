"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Project, ProjectCategory, projects } from "@/data/projects";
import { twMerge } from "tailwind-merge";

const categories: ProjectCategory[] = [
    "All",
    "App Design",
    "Web Design",
    "Branding",
];

export default function WorksGrid() {
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesCategory =
                activeCategory === "All" || project.category === activeCategory;
            const matchesSearch =
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    return (
        <>
            {/* Filters & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={twMerge(
                                "px-6 py-2 rounded-full text-sm font-bold transition-colors shadow-sm",
                                activeCategory === category
                                    ? "bg-primary text-white shadow-md"
                                    : "bg-white text-deep-teal hover:bg-primary/10"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <div className="relative w-full md:w-80">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-deep-teal/40 text-[20px]">
                            search
                        </span>
                    </div>
                    <input
                        type="text"
                        className="w-full bg-white border-none rounded-full py-3 pl-12 pr-6 text-sm text-deep-teal placeholder:text-deep-teal/30 focus:ring-2 focus:ring-primary/20 shadow-sm"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredProjects.map((project) => (
                    <div
                        key={project.id}
                        className="group bg-white rounded-xl p-4 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] transition-all flex flex-col cursor-pointer"
                    >
                        <div
                            className={`relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-6 bg-${project.color}/10`}
                        >
                            <div className="absolute top-4 left-4 z-10">
                                <span
                                    className={`bg-${project.color} text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider`}
                                >
                                    {project.category}
                                </span>
                            </div>
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="flex items-center justify-between px-2 pb-2">
                            <div>
                                <h3 className="text-deep-teal text-xl font-bold mb-1">
                                    {project.title}
                                </h3>
                                <p className="text-deep-teal/50 text-xs font-medium uppercase tracking-widest">
                                    {project.subtitle}
                                </p>
                            </div>
                            <div className="bg-deep-teal/5 text-deep-teal size-10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                <span className="material-symbols-outlined text-[20px]">
                                    arrow_forward
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
