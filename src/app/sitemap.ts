import type { MetadataRoute } from "next";
import { architecturePages, oldToNewServiceUrlMap } from "@/config/architecture";
import {
  blogArticles,
  blogCategories,
  hasPublishedBlogArticles,
} from "@/config/blog";
import { fallbackLocale, locales, localizedPath } from "@/config/i18n";
import {
  getLocalizedServiceAlternates,
  getLocalizedServicePath,
  localizedServicePages,
} from "@/config/localized-service-pages";
import { servicePages } from "@/config/service-pages";
import { getAbsoluteUrl } from "@/lib/seo";
import { getProjectPath, getProjectsPath } from "@/config/projects-i18n";
import { projects } from "@/data/projects";
import { getArchitectureHubPath } from "@/config/architecture-hub-i18n";
import { newWheelHubLocales } from "@/config/new-wheel-hubs";
import { frameStraighteningPaths } from "@/config/frame-straightening-paths";
import { getServiceLanguagePaths } from "@/lib/service-language-paths";
import { findServiceTranslationGroup } from "@/config/service-translation-paths";
import { citiesHubPaths, newCityHubLocales } from "@/config/geography-paths";
import { bodyPanelPaths } from "@/config/body-panel-paths";
import { brandDirectoryPaths } from "@/config/brand-directory";
import { cityServicePaths } from "@/config/city-service-paths";
import { informationPaths, findInformationKind } from "@/config/information-paths";

function serviceAlternates(path: string) {
  if (!findServiceTranslationGroup(path)) return {};
  const paths = getServiceLanguagePaths(path);
  return Object.keys(paths).length ? { alternates: { languages: {
    ...Object.fromEntries(Object.entries(paths).map(([locale, href]) => [locale, getAbsoluteUrl(href!)])),
    ...(paths.es ? { "x-default": getAbsoluteUrl(paths.es) } : {}),
  } } } : {};
}

function cityAlternates(path: string) {
  if (!Object.values(citiesHubPaths).includes(path)) return {};
  return { alternates: { languages: {
    ...Object.fromEntries(Object.entries(citiesHubPaths).map(([locale, href]) => [locale, getAbsoluteUrl(href)])),
    "x-default": getAbsoluteUrl(citiesHubPaths.es),
  } } };
}

export const dynamic = "force-static";
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const homepageLastModified = new Date("2026-07-23T18:12:05.000Z");
  const serviceContentLastModified = new Date("2026-07-23T16:35:02.000Z");
  const blogContentLastModified = new Date("2026-07-22T19:45:14.000Z");
  const projectIndexLastModified = new Date(
    Math.max(...projects.map((project) => Date.parse(project.publishedAt))),
  );

  const languagePages = locales.map((locale) => ({
    url: getAbsoluteUrl(localizedPath(locale)),
    lastModified: homepageLastModified,
    alternates: {
      languages: {
        ...Object.fromEntries(
          locales.map((item) => [item, getAbsoluteUrl(localizedPath(item))]),
        ),
        "x-default": getAbsoluteUrl(localizedPath(fallbackLocale)),
      },
    },
  }));

  const redirectedOldPaths = new Set(oldToNewServiceUrlMap.map((item) => item.old.slice(1)));
  const seoServicePages = servicePages
    .filter((page) => !redirectedOldPaths.has(page.slug))
    .map((page) => ({
      url: getAbsoluteUrl(`/${page.slug}`),
      ...serviceAlternates(`/${page.slug}`),
      lastModified: serviceContentLastModified,
    }));

  const architectureSeoPages = architecturePages
    .filter(
      (page) =>
        !findInformationKind(page.path) &&
        !Object.values(cityServicePaths).some(paths=>paths.es===page.path) &&
        page.path !== "/trabajos-realizados" &&
        page.path !== "/ciudades/torrevieja" &&
        page.path !== "/marcas" &&
        (hasPublishedBlogArticles || page.path !== "/blog"),
    )
    .map((page) => ({
      url: getAbsoluteUrl(page.path),
      ...serviceAlternates(page.path),
      ...cityAlternates(page.path),
    }));
  const blogCategoryPages = (hasPublishedBlogArticles ? blogCategories : []).map(
    (category) => ({
      url: getAbsoluteUrl(`/blog/categoria/${category.slug}`),
      lastModified: blogContentLastModified,
    }),
  );
  const blogArticlePages = blogArticles.map((article) => ({
    url: getAbsoluteUrl(`/blog/${article.slug}`),
    lastModified: new Date(article.dateModified),
  }));
  const projectIndexPages = locales.map((locale) => ({
    url: getAbsoluteUrl(getProjectsPath(locale)),
    lastModified: projectIndexLastModified,
    alternates: {
      languages: {
        ...Object.fromEntries(locales.map((item) => [item, getAbsoluteUrl(getProjectsPath(item))])),
        "x-default": getAbsoluteUrl(getProjectsPath(fallbackLocale)),
      },
    },
  }));
  const projectDetailPages = projects.flatMap((project) => {
    const images = [...new Set([
      ...("beforeImage" in project ? [project.beforeImage] : []),
      project.afterImage,
      ...(project.gallery ?? []).map((photo) => photo.src),
      ...(project.comparisons ?? []).flatMap(({ beforeImage, afterImage }) => [beforeImage, afterImage]),
    ])].map(getAbsoluteUrl);

    return locales.map((locale) => ({
      url: getAbsoluteUrl(getProjectPath(locale, project.slug)),
      images,
      lastModified: new Date(project.publishedAt),
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((item) => [item, getAbsoluteUrl(getProjectPath(item, project.slug))]),
          ),
          "x-default": getAbsoluteUrl(getProjectPath(fallbackLocale, project.slug)),
        },
      },
    }));
  });
  const localizedServiceSeoPages = localizedServicePages.map((page) => {
    const alternates = getLocalizedServiceAlternates(page);
    const languages = {
      [page.locale]: getAbsoluteUrl(getLocalizedServicePath(page)),
      ...Object.fromEntries(
        alternates.map((alternate) => [
          alternate.locale,
          getAbsoluteUrl(getLocalizedServicePath(alternate)),
        ]),
      ),
    };
    if (languages.es) Object.assign(languages, { "x-default": languages.es });

    return {
      url: getAbsoluteUrl(getLocalizedServicePath(page)),
      lastModified: new Date(page.completeTranslation ? "2026-11-28T00:00:00.000Z" : "2026-08-15T00:00:00.000Z"),
      alternates: { languages },
      ...serviceAlternates(getLocalizedServicePath(page)),
    };
  });
  const localizedHubPages = ([
    { locale: "en", kind: "services" },
    { locale: "en", kind: "cities" },
    { locale: "ru", kind: "services" },
    { locale: "ru", kind: "cities" },
    { locale: "de", kind: "services" },
    { locale: "de", kind: "cities" },
    { locale: "uk", kind: "services" },
    { locale: "uk", kind: "cities" },
    { locale: "pl", kind: "services" },
  ] as const).map(({ locale, kind }) => ({
    url: getAbsoluteUrl(getArchitectureHubPath(locale, kind)),
    ...cityAlternates(getArchitectureHubPath(locale, kind)),
    lastModified: new Date("2026-10-24T00:00:00.000Z"),
  }));

  return [
    ...Object.values(informationPaths).flatMap(paths=>Object.values(paths).map(path=>({url:getAbsoluteUrl(path),alternates:{languages:{...Object.fromEntries(Object.entries(paths).map(([locale,href])=>[locale,getAbsoluteUrl(href)])),"x-default":getAbsoluteUrl(paths.es)}}}))),
    ...Object.values(cityServicePaths).flatMap(paths=>Object.values(paths).map(path=>({url:getAbsoluteUrl(path),alternates:{languages:{...Object.fromEntries(Object.entries(paths).map(([l,p])=>[l,getAbsoluteUrl(p)])),"x-default":getAbsoluteUrl(paths.es)}}}))),
    ...Object.values(brandDirectoryPaths).map(path => ({url:getAbsoluteUrl(path),alternates:{languages:{...Object.fromEntries(Object.entries(brandDirectoryPaths).map(([l,p])=>[l,getAbsoluteUrl(p)])),"x-default":getAbsoluteUrl(brandDirectoryPaths.es)}}})),
    ...Object.values(bodyPanelPaths).flatMap(paths => Object.values(paths).map(path => ({
      url: getAbsoluteUrl(path), alternates: { languages: {
        ...Object.fromEntries(Object.entries(paths).map(([locale, href]) => [locale, getAbsoluteUrl(href)])),
        "x-default": getAbsoluteUrl(paths.es),
      } },
    }))),
    ...newCityHubLocales.map((locale) => ({ url: getAbsoluteUrl(citiesHubPaths[locale]), ...cityAlternates(citiesHubPaths[locale]) })),
    ...languagePages,
    ...newWheelHubLocales.map((locale) => ({ url: getAbsoluteUrl(getArchitectureHubPath(locale, "services")) })),
    ...localizedHubPages,
    ...localizedServiceSeoPages,
    ...Object.values(frameStraighteningPaths).map(path => ({ url: getAbsoluteUrl(path), alternates: { languages: { ...Object.fromEntries(Object.entries(frameStraighteningPaths).map(([l, p]) => [l, getAbsoluteUrl(p)])), "x-default": getAbsoluteUrl(frameStraighteningPaths[fallbackLocale]) } } })),
    ...architectureSeoPages,
    ...blogCategoryPages,
    ...blogArticlePages,
    ...seoServicePages,
    ...projectIndexPages,
    ...projectDetailPages,
  ];
}
