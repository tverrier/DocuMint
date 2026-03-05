export { config, type Locale } from "./config";
export { getMessagesForLocale } from "./lib/get-messages";
export { default as defaultMailTranslations } from "./translations/en/mail.json";
export type {
	MarketingMessages,
	SaasMessages,
	MailMessages,
	SharedMessages,
} from "./types";
