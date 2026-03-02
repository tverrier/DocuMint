"use client";

import type { BadgeProps } from "@repo/ui/components/badge";
import { Badge } from "@repo/ui/components/badge";
import { useTranslations } from "next-intl";

export function SubscriptionStatusBadge({
	status,
}: {
	status: string;
	className?: string;
}) {
	const t = useTranslations("settings.billing.activePlan.status");

	const badgeLabels: Record<string, string> = {
		active: t("active"),
		canceled: t("canceled"),
		expired: t("expired"),
		incomplete: t("incomplete"),
		past_due: t("past_due"),
		paused: t("paused"),
		trialing: t("trialing"),
		unpaid: t("unpaid"),
	};

	const badgeColors: Record<string, BadgeProps["status"]> = {
		active: "success",
		canceled: "error",
		expired: "error",
		incomplete: "warning",
		past_due: "warning",
		paused: "warning",
		trialing: "info",
		unpaid: "error",
	};

	return <Badge status={badgeColors[status]}>{badgeLabels[status]}</Badge>;
}
