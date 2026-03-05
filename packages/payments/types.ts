export interface RecurringPrice {
	type: "recurring";
	productId: string;
	interval: "month" | "year";
	amount: number;
	currency: string;
	seatBased?: boolean;
	trialPeriodDays?: number;
}

export interface OneTimePrice {
	type: "one-time";
	productId: string;
	amount: number;
	currency: string;
}

export type PlanPrice = RecurringPrice | OneTimePrice;

export interface PaidPlan {
	prices: PlanPrice[];
	recommended?: boolean;
	hidden?: boolean;
	limits?: Record<string, number>;
}

export interface EnterprisePlan {
	isEnterprise: true;
	recommended?: boolean;
	hidden?: boolean;
}

export type Plan = PaidPlan | EnterprisePlan;

export interface PaymentsConfig {
	billingAttachedTo: "user" | "organization";
	requireActiveSubscription: boolean;
	defaultLimits: Record<string, number>;
	plans: Record<string, Plan>;
}

export type CreateCheckoutLink = (params: {
	type: "subscription" | "one-time";
	productId: string;
	email?: string;
	name?: string;
	redirectUrl?: string;
	customerId?: string;
	organizationId?: string;
	userId?: string;
	trialPeriodDays?: number;
	seats?: number;
}) => Promise<string | null>;

export type CreateCustomerPortalLink = (params: {
	subscriptionId?: string;
	customerId: string;
	redirectUrl?: string;
}) => Promise<string | null>;

export type SetSubscriptionSeats = (params: {
	id: string;
	seats: number;
}) => Promise<void>;

export type CancelSubscription = (id: string) => Promise<void>;

export type WebhookHandler = (req: Request) => Promise<Response>;

export type PaymentProvider = {
	createCheckoutLink: CreateCheckoutLink;
	createCustomerPortalLink: CreateCustomerPortalLink;
	webhookHandler: WebhookHandler;
};
