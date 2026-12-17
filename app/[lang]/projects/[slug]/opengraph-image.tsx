import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getProject, projects } from "@/content/projects";
import { isLocale, locales } from "@/lib/i18n";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Alejandro Sanz Huerta";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((project) => ({ lang, slug: project.slug })));
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: segment, slug } = await params;
  const lang = isLocale(segment) ? segment : "es";
  const project = getProject(slug) ?? projects[0];
  // A project with its own social preview (Cover_Maker's, in its Tape & Console look) uses it as is.
  if (project.ogImage) {
    const png = await readFile(join(process.cwd(), "public", project.ogImage));
    return new Response(png, { headers: { "Content-Type": "image/png" } });
  }
  const icon = await readFile(join(process.cwd(), "public", project.icon));
  return ogImage({
    kicker: lang === "en" ? "Project · Free download" : "Proyecto · Descarga gratuita",
    title: project.name,
    subtitle: project.tagline[lang],
    footer: [...(project.platforms?.[lang] ?? []), project.licence].filter(Boolean).join(" · "),
    icon: `data:image/svg+xml;base64,${icon.toString("base64")}`,
  });
}
