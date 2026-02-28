import { config as authConfig } from "@repo/auth/config";
import { config as paymentsConfig } from "@repo/payments/config";
import { createPurchasesHelper } from "@repo/payments/lib/helper";
import { orpcClient } from "@shared/lib/orpc-client";
import { redirect } from "next/navigation";
import type { PropsWithChildren } from "react";
import { getOrganizationList, getSession } from "@/modules/auth/lib/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Layout({ children }: PropsWithChildren) {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	if (authConfig.users.enableOnboarding && !session.user.onboardingComplete) {
		redirect("/onboarding");
	}

	const organizations = await getOrganizationList();

	if (
		authConfig.organizations.enable &&
		authConfig.organizations.requireOrganization
	) {
		const organization =
			organizations.find(
				(org) => org.id === session?.session.activeOrganizationId,
			) || organizations[0];

		if (!organization) {
			redirect("/new-organization");
		}
	}

	const hasFreePlan = Object.values(paymentsConfig.plans).some(
		(plan) => "isFree" in plan,
	);

	if (
		((authConfig.organizations.enable &&
			paymentsConfig.billingAttachedTo === "organization") ||
			paymentsConfig.billingAttachedTo === "user") &&
		!hasFreePlan
	) {
		const organizationId =
			authConfig.organizations.enable &&
			paymentsConfig.billingAttachedTo === "organization"
				? session?.session.activeOrganizationId ||
					organizations?.at(0)?.id
				: undefined;

		const purchases = await orpcClient.payments.listPurchases({
			organizationId,
		});

		const { activePlan } = createPurchasesHelper(purchases);

		if (!activePlan) {
			redirect("/choose-plan");
		}
	}

	return children;
}
