import { notFound } from "next/navigation";
import { locales, type Locale } from "@/config/locales";
import { cityKeys, type CityKey } from "@/config/city-service-paths";
import { getCityServicePage } from "@/config/city-service-pages";
import { getArchitectureMetadata } from "@/config/architecture";
import { ArchitecturePage } from "@/components/page/architecture-page";
type Props={params:Promise<{lang:string;slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return locales.filter(l=>l!=="es").flatMap(lang=>cityKeys.map(slug=>({lang,slug})));}
function getPage(lang:string,slug:string){if(lang==="es"||!locales.includes(lang as Locale)||!cityKeys.includes(slug as CityKey))notFound();return getCityServicePage(lang as Locale,slug as CityKey);}
export async function generateMetadata({params}:Props){const{lang,slug}=await params;return getArchitectureMetadata(getPage(lang,slug));}
export default async function CityRoute({params}:Props){const{lang,slug}=await params;return <ArchitecturePage page={getPage(lang,slug)}/>;}
