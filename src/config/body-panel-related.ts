import type { Locale } from "@/config/locales";
import type { PanelTopic } from "@/config/body-panel-locales/types";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { bodyPanelCopy } from "@/config/body-panel-locales";
import { projects } from "@/data/projects";
import { getProjectPath } from "@/config/projects-i18n";

const relatedTopics: Record<string, readonly PanelTopic[]> = {
  body: ["quarter", "sills", "metal"], paint: ["roof", "tailgate"], fullPaint: ["roof"],
  wing: ["quarter"], door: ["sills"], bonnet: [], bumper: [], scratches: [],
  bodyPaint: ["metal", "underbody"], insurance: ["quarter", "metal"], frame: ["quarter", "sills", "metal"],
};

export function bodyPanelRelatedLinks(locale: Locale, key: string) {
  const copy = bodyPanelCopy[locale];
  const links = (relatedTopics[key] ?? []).map(topic => ({
    href: bodyPanelPaths[topic][locale],
    label: topic === "metal" ? copy.names[0] : topic === "underbody" ? copy.names[1] : copy.topics[topic].name,
    text: "",
  }));
  const proofSlugs: Record<string, string> = {
    wing: "reparacion-pintura-aleta-delantera-bmw-torrevieja",
    door: "reparacion-pintura-puerta-nissan-torrevieja",
    bumper: "reparacion-pintura-paragolpes-delantero-nissan-juke-torrevieja",
  };
  const slug = proofSlugs[key];
  const project = slug ? projects.find(p => p.slug === slug) : undefined;
  if (slug && !project) throw new Error(`Missing bodywork proof: ${key}`);
  return project ? [...links, { href: getProjectPath(locale, project.slug), label: project.title[locale], text: "" }] : links;
}
