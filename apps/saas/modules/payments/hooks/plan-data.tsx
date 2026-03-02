import type { config } from "@repo/payments/config";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type ProductReferenceId = keyof typeof config.plans;

export function usePlanData() {
	const t = useTranslations("pricing.products");

	const planData: Record<
		ProductReferenceId,
		{
			title: string;
			description: ReactNode;
			features: ReactNode[];
		}
	> = {
		free: {
			title: t("free.title"),
			description: t("free.description"),
			features: [
				t("free.features.anotherFeature"),
				t("free.features.limitedSupport"),
			],
		},
		pro: {
			title: t("pro.title"),
			description: t("pro.description"),
			features: [
				t("pro.features.anotherFeature"),
				t("pro.features.fullSupport"),
			],
		},
		enterprise: {
			title: t("enterprise.title"),
			description: t("enterprise.description"),
			features: [
				t("enterprise.features.unlimitedProjects"),
				t("enterprise.features.enterpriseSupport"),
			],
		},
		lifetime: {
			title: t("lifetime.title"),
			description: t("lifetime.description"),
			features: [
				t("lifetime.features.noRecurringCosts"),
				t("lifetime.features.extendSupport"),
			],
		},
	};

	return { planData };
}
