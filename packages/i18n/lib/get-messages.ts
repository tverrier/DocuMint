import deepmerge from "deepmerge";
import { config, type Locale } from "../config";

export type TranslationScope = "marketing" | "saas" | "mail";

async function importLocaleMessages<T>(
	locale: Locale,
	scope: TranslationScope,
): Promise<T> {
	return (
		await import(
			`../translations/${locale}/${scope}.json`
		)
	).default as T;
}

export async function getMessagesForLocale<T = Record<string, unknown>>(
	locale: Locale,
	scope: TranslationScope,
): Promise<T> {
	const localeMessages = await importLocaleMessages<T>(locale, scope);

	if (locale === config.defaultLocale) {
		return localeMessages;
	}

	const defaultLocaleMessages = await importLocaleMessages<T>(
		config.defaultLocale,
		scope,
	);
	return deepmerge(defaultLocaleMessages, localeMessages) as T;
}
