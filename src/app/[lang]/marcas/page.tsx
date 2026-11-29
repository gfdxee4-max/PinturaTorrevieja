import { notFound } from "next/navigation";
import { locales, type Locale } from "@/config/locales";
import { getBrandDirectoryPage } from "@/config/brand-directory";
import { getArchitectureMetadata } from "@/config/architecture";
import { ArchitecturePage } from "@/components/page/architecture-page";
type Props = { params: Promise<{lang:string}> };
export const dynamicParams = false;
export function generateStaticParams() { return locales.filter(l=>l!=="es").map(lang=>({lang})); }
function pageFor(lang:string) { if(lang==="es"||!locales.includes(lang as Locale)) notFound(); return getBrandDirectoryPage(lang as Locale); }
export async function generateMetadata({params}:Props) { return getArchitectureMetadata(pageFor((await params).lang)); }
export default async function BrandRoute({params}:Props) { return <ArchitecturePage page={pageFor((await params).lang)} />; }
