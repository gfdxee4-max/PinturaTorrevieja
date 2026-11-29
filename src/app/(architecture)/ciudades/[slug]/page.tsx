import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitecturePage } from "@/components/page/architecture-page";
import { cityKeys, type CityKey } from "@/config/city-service-paths";
import { getCityServicePage } from "@/config/city-service-pages";
import {
  getArchitectureMetadata,
  getArchitecturePage,
} from "@/config/architecture";

type CityPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return cityKeys.map(slug=>({slug}));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = cityKeys.includes(slug as CityKey) ? getCityServicePage("es",slug as CityKey) : getArchitecturePage(`/ciudades/${slug}`);

  if (!page) {
    return {};
  }

  return getArchitectureMetadata(page);
}

export default async function CityArchitecturePage({ params }: CityPageProps) {
  const { slug } = await params;
  const page = cityKeys.includes(slug as CityKey) ? getCityServicePage("es",slug as CityKey) : getArchitecturePage(`/ciudades/${slug}`);

  if (!page) {
    notFound();
  }

  return <ArchitecturePage page={page} />;
}
