"use client";
import { PricingTable } from "@payments/components/PricingTable";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useTranslations } from "next-intl";

export function ChangePlan({
	organizationId,
	userId,
	activePlanId,
}: {
	organizationId?: string;
	userId?: string;
	activePlanId?: string;
}) {
	const t = useTranslations("settings.billing.changePlan");

	return (
		<SettingsItem title={t("title")} description={t("description")}>
			<PricingTable
				organizationId={organizationId}
				userId={userId}
				activePlanId={activePlanId}
			/>
		</SettingsItem>
	);
}
