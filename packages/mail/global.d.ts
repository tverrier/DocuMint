import type { Messages } from "./lib/i18n";

declare global {
	interface IntlMessages extends Messages {}
}
