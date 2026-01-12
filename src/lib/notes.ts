import fs from "fs";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import { ReactNode } from "react";

const postsDirectory = path.join(process.cwd(), "src/content/notes");

export interface NoteMeta {
    slug: string;
    title: string;
    date: string;
    category: string;
    excerpt: string;
    image?: string;
    featured?: boolean;
}

export interface Note extends NoteMeta {
    content: ReactNode;
}

export async function getNoteBySlug(slug: string): Promise<Note | undefined> {
    const realSlug = slug.replace(/\.mdx$/, "");
    const filePath = path.join(postsDirectory, `${realSlug}.mdx`);

    try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        const { content, frontmatter } = await compileMDX<NoteMeta>({
            source: fileContent,
            options: { parseFrontmatter: true },
        });

        return {
            ...frontmatter,
            slug: realSlug,
            content,
            title: frontmatter.title || realSlug,
            date: frontmatter.date || "",
        } as Note;
    } catch (e) {
        return undefined;
    }
}

export async function getAllNotes(): Promise<NoteMeta[]> {
    const files = fs.readdirSync(postsDirectory);
    const notes = await Promise.all(
        files.map(async (file) => {
            const { frontmatter } = await compileMDX<NoteMeta>({
                source: fs.readFileSync(path.join(postsDirectory, file), "utf8"),
                options: { parseFrontmatter: true },
            });

            return {
                ...frontmatter,
                slug: file.replace(/\.mdx$/, ""),
            } as NoteMeta;
        })
    );

    return notes.sort((a, b) => (new Date(b.date) > new Date(a.date) ? 1 : -1));
}
