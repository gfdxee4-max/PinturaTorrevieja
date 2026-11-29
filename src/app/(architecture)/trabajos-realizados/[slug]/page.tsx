import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/projects/project-detail-page";
import { getProject, projects } from "@/data/projects";
import { getProjectMetadata } from "@/lib/project-seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 86400;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const metadata = getProjectMetadata(project, "es");
  if (project.slug === "restauracion-carroceria-danos-graves-torrevieja") {
    metadata.title = "Restauración de carrocería en Torrevieja: antes y después";
    metadata.description = "Fotos reales de la restauración de carrocería en PaintLab Torrevieja: antes y después de reparar y pintar la aleta trasera derecha, el capó y el techo.";
  }
  return metadata;
}

export default async function SpanishProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return <ProjectDetailPage locale="es" project={project} />;
}
