import type { PurchaseSchema } from "@repo/database";
import type { z } from "zod";
import { config } from "../config";
import type { PaidPlan } from "../types";

type PlanId = keyof typeof config.plans;
type PurchaseWithoutTimestamps = Omit<
	z.infer<typeof PurchaseSchema>,
	"createdAt" | "updatedAt"
>;

const planEntries = Object.entries(config.plans);

function findPlanByProductId(productId: string) {
	return planEntries.find(
		([_, plan]) =>
			"prices" in plan &&
			(plan as PaidPlan).prices.some(
				(price) => price.productId === productId,
			),
	);
}

function getActivePlanFromPurchases(purchases?: PurchaseWithoutTimestamps[]) {
	const subscriptionPurchase = purchases?.find(
		(purchase) => purchase.type === "SUBSCRIPTION",
	);

	if (subscriptionPurchase) {
		const plan = findPlanByProductId(subscriptionPurchase.productId);

		if (!plan) {
			return null;
		}

		const [planId, planDetails] = plan;

		return {
			id: planId as PlanId,
			price:
				"prices" in planDetails
					? (planDetails as PaidPlan).prices.find(
							(price) =>
								price.productId ===
								subscriptionPurchase.productId,
						)
					: undefined,
			status: subscriptionPurchase.status || "active",
			purchaseId: subscriptionPurchase.id,
		};
	}

	const oneTimePurchase = purchases?.find(
		(purchase) => purchase.type === "ONE_TIME",
	);

	if (oneTimePurchase) {
		const plan = findPlanByProductId(oneTimePurchase.productId);

		if (!plan) {
			return null;
		}

		const [planId, planDetails] = plan;

		return {
			id: planId as PlanId,
			price:
				"prices" in planDetails
					? (planDetails as PaidPlan).prices.find(
							(price) =>
								price.productId === oneTimePurchase.productId,
						)
					: undefined,
			status: "active",
			purchaseId: oneTimePurchase.id,
		};
	}

	if (!config.requireActiveSubscription) {
		return {
			id: "free" as PlanId,
			price: undefined,
			status: "active",
		};
	}

	return null;
}

export function createPurchasesHelper(purchases: PurchaseWithoutTimestamps[]) {
	const activePlan = getActivePlanFromPurchases(purchases);

	const hasSubscription = (planIds?: PlanId[] | PlanId) => {
		return (
			!!activePlan &&
			(Array.isArray(planIds)
				? planIds.includes(activePlan.id)
				: planIds === activePlan.id)
		);
	};

	const hasPurchase = (planId: PlanId) => {
		return !!purchases?.some((purchase) => {
			const plan = planEntries.find(([id]) => id === planId);
			if (!plan) {
				return false;
			}

			const [_, planDetails] = plan;

			return "prices" in planDetails
				? (planDetails as PaidPlan).prices.some(
						(price) => price.productId === purchase.productId,
					)
				: false;
		});
	};

	return { activePlan, hasSubscription, hasPurchase };
}

export function getLimitsForPlan(planId?: string): Record<string, number> {
	if (!planId) {
		return config.defaultLimits;
	}
	const plan = config.plans[planId];
	if (!plan || "isEnterprise" in plan) {
		return {};
	}
	return { ...config.defaultLimits, ...plan.limits };
}

export function getPlanLimit(
	planId: string | undefined,
	key: string,
): number {
	const limits = getLimitsForPlan(planId);
	return limits[key] ?? 0;
}
