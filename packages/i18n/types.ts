import type { config } from "./config";
import type marketingMessages from "./translations/en/marketing.json";
import type saasMessages from "./translations/en/saas.json";
import type mailMessages from "./translations/en/mail.json";

export type Locale = keyof typeof config.locales;

export type MarketingMessages = typeof marketingMessages;
export type SaasMessages = typeof saasMessages;
export type MailMessages = typeof mailMessages;
