import type { config } from "./config";
import type marketingMessages from "./translations/en/marketing.json";
import type saasMessages from "./translations/en/saas.json";
import type mailMessages from "./translations/en/mail.json";
import type sharedMessages from "./translations/en/shared.json";

export type Locale = keyof typeof config.locales;

export type SharedMessages = typeof sharedMessages;
export type MarketingMessages = typeof marketingMessages & SharedMessages;
export type SaasMessages = typeof saasMessages & SharedMessages;
export type MailMessages = typeof mailMessages;
