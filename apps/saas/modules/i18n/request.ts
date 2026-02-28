import { getUserLocale } from "@i18n/lib/locale-cookie";
import { getMessagesForLocale } from "@repo/i18n";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ requestLocale }) => {
	let locale = await requestLocale;

	if (!locale) {
		locale = await getUserLocale();
	}

	return {
		locale,
		messages: await getMessagesForLocale(locale),
	};
});
