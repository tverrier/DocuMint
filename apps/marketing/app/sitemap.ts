import { getAllPosts } from "@blog/lib/posts";
import { config as i18nConfig } from "@repo/i18n/config";
import { allLegalPages } from "content-collections";
import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/base-url";

const baseUrl = getBaseUrl();
const locales = Object.keys(i18nConfig.locales);
const defaultLocale = i18nConfig.defaultLocale;

function localePath(locale: string, path: string): string {
	const prefix = locale === defaultLocale ? "" : `/${locale}`;
	return `${prefix}${path}`;
}

const staticMarketingPages = ["", "/changelog"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const posts = await getAllPosts();

	return [
		...staticMarketingPages.flatMap((page) =>
			locales.map((locale) => ({
				url: new URL(localePath(locale, page), baseUrl).href,
				lastModified: new Date(),
			})),
		),
		...posts.map((post) => ({
			url: new URL(localePath(post.locale, `/blog/${post.path}`), baseUrl)
				.href,
			lastModified: new Date(),
		})),
		...allLegalPages.map((page) => ({
			url: new URL(
				localePath(page.locale, `/legal/${page.path}`),
				baseUrl,
			).href,
			lastModified: new Date(),
		})),
	];
}
