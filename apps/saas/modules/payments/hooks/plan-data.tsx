import { config } from "@repo/payments/config";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type PlanDataEntry = {
	title: string;
	description: ReactNode;
	features: ReactNode[];
};

export function usePlanData() {
	const t = useTranslations("pricing.products");

	const planData: Record<string, PlanDataEntry> = {};

	for (const planId of Object.keys(config.plans)) {
		planData[planId] = {
			title: t(`${planId}.title`),
			description: t(`${planId}.description`),
			features: Object.values(
				(t.raw(`${planId}.features`) as Record<string, string>) ?? {},
			),
		};
	}

	if (!config.requireActiveSubscription) {
		planData.free = {
			title: t("free.title"),
			description: t("free.description"),
			features: Object.values(
				(t.raw("free.features") as Record<string, string>) ?? {},
			),
		};
	}

	return { planData };
}
