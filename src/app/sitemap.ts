import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getAllNotes } from "@/lib/notes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = "https://binjan.design"; // Replace with actual URL

    // Static routes
    const routes = [
        "",
        "/services",
        "/works",
        "/notes",
        "/experience",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
    }));

    // Dynamic Works routes
    const workRoutes = projects.map((project) => ({
        url: `${baseUrl}/works/${project.id}`,
        lastModified: new Date(),
    }));

    // Dynamic Notes routes
    const notes = await getAllNotes();
    const noteRoutes = notes.map((note) => ({
        url: `${baseUrl}/notes/${note.slug}`,
        lastModified: new Date(note.date),
    }));

    return [...routes, ...workRoutes, ...noteRoutes];
}
