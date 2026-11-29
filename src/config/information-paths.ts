import { locales, type Locale } from "@/config/locales";
export const informationKinds=["contact","about","faq"] as const;
export type InformationKind=(typeof informationKinds)[number];
const slugs:Record<Locale,readonly[string,string,string]>={
  es:["contacto","sobre-nosotros","faq"],en:["contact","about-workshop","faq"],ru:["kontakty","o-masterskoy","faq"],uk:["kontakty","pro-maysternyu","faq"],de:["kontakt","ueber-die-werkstatt","faq"],fr:["contact","atelier","faq"],pl:["kontakt","o-warsztacie","faq"],nl:["contact","over-de-werkplaats","faq"],it:["contatti","officina","faq"],nb:["kontakt","om-verkstedet","faq"],fi:["yhteystiedot","korjaamosta","faq"],da:["kontakt","om-vaerkstedet","faq"],sv:["kontakt","om-verkstaden","faq"],sk:["kontakt","o-dielni","faq"],hu:["kapcsolat","a-muhelyrol","faq"],bg:["kontakti","za-serviza","faq"],pt:["contactos","sobre-a-oficina","faq"],el:["epikoinonia","to-synergeio","faq"],cs:["kontakt","o-dilne","faq"],
};
export const informationPaths=Object.fromEntries(informationKinds.map((kind,index)=>[kind,Object.fromEntries(locales.map(locale=>[locale,locale==="es"?`/${slugs[locale][index]}`:`/${locale}/${slugs[locale][index]}`]))])) as Record<InformationKind,Record<Locale,string>>;
export function findInformationKind(path:string){return informationKinds.find(kind=>Object.values(informationPaths[kind]).includes(path));}
const paths=Object.values(informationPaths).flatMap(Object.values);
if(paths.length!==locales.length*3||new Set(paths).size!==paths.length)throw new Error("Incomplete or duplicate information routes");
