"use client";

import { LocaleLink } from "@i18n/routing";
import { cn } from "@repo/ui";
import { Button } from "@repo/ui/components/button";
import { Tabs, TabsList, TabsTrigger } from "@repo/ui/components/tabs";
import {
	ArrowRightIcon,
	BadgePercentIcon,
	CheckIcon,
	StarIcon,
} from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { config } from "@/config";

function hasPrice(plan: {
	price?: number;
	monthlyPrice?: number;
	yearlyPrice?: number;
}): boolean {
	return (
		(plan.price !== undefined && plan.price !== null && plan.price > 0) ||
		(plan.monthlyPrice !== undefined &&
			plan.monthlyPrice !== null &&
			plan.monthlyPrice > 0) ||
		(plan.yearlyPrice !== undefined &&
			plan.yearlyPrice !== null &&
			plan.yearlyPrice > 0)
	);
}

function isRecurringPlan(plan: {
	monthlyPrice?: number;
	yearlyPrice?: number;
}): boolean {
	return (
		(plan.monthlyPrice !== undefined && plan.monthlyPrice !== null) ||
		(plan.yearlyPrice !== undefined && plan.yearlyPrice !== null)
	);
}

function formatPrice(
	plan: {
		price?: number;
		monthlyPrice?: number;
		yearlyPrice?: number;
	},
	interval: "month" | "year",
	formatNumber: (value: number) => string,
): string {
	if (plan.price !== undefined && plan.price !== null) {
		return formatNumber(plan.price);
	}
	if (interval === "year" && plan.yearlyPrice !== undefined) {
		return formatNumber(plan.yearlyPrice);
	}
	if (plan.monthlyPrice !== undefined) {
		return formatNumber(plan.monthlyPrice);
	}
	return "";
}

export function PricingSection() {
	const t = useTranslations();
	const format = useFormatter();
	const [interval, setBillingInterval] = useState<"month" | "year">("month");

	const signupUrl = useMemo(
		() =>
			config.saasUrl &&
			`${String(config.saasUrl).replace(/\/$/, "")}/signup`,
		[],
	);

	const plans = useMemo(
		() =>
			[
				{
					title: t("pricing.products.free.title") ?? "",
					description: t("pricing.products.free.description") ?? "",
					features: [
						t("pricing.products.free.features.anotherFeature") ??
							"",
						t("pricing.products.free.features.limitedSupport") ??
							"",
					],
					price: 0,
					cta: t("pricing.getStarted") ?? "",
					to: signupUrl ?? "#",
				},
				{
					title: t("pricing.products.pro.title") ?? "",
					description: t("pricing.products.pro.description") ?? "",
					features: [
						t("pricing.products.pro.features.anotherFeature") ?? "",
						t("pricing.products.pro.features.fullSupport") ?? "",
					],
					monthlyPrice: 29,
					yearlyPrice: 299,
					cta: t("pricing.getStarted") ?? "",
					recommended: true,
					trialPeriod: 7,
					to: signupUrl ?? "#",
				},
				{
					title: t("pricing.products.lifetime.title") ?? "",
					description:
						t("pricing.products.lifetime.description") ?? "",
					features: [
						t(
							"pricing.products.lifetime.features.noRecurringCosts",
						) ?? "",
						t("pricing.products.lifetime.features.extendSupport") ??
							"",
					],
					price: 499,
					cta: t("pricing.getStarted") ?? "",
					to: signupUrl ?? "#",
				},
			] satisfies Array<{
				title: string;
				description: string;
				features: string[];
				cta: string;
				recommended?: boolean;
				trialPeriod?: number;
				price?: number;
				monthlyPrice?: number;
				yearlyPrice?: number;
				to: string;
			}>,
		[t, signupUrl],
	);

	const hasSubscriptions = plans.some(
		(p) => p.monthlyPrice !== undefined || p.yearlyPrice !== undefined,
	);

	return (
		<section
			id="pricing"
			className="scroll-mt-16 py-12 lg:py-16 bg-primary/5"
		>
			<div className="container">
				<div className="mb-6 max-w-3xl mx-auto text-center">
					<h1 className="font-medium text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-tight text-foreground">
						{t("pricing.title")}
					</h1>
					<p className="mt-2 text-foreground/60 text-sm sm:text-lg">
						{t("pricing.description")}
					</p>
				</div>

				<div className="@container">
					{hasSubscriptions && (
						<div className="mb-8 flex justify-center">
							<Tabs
								value={interval}
								onValueChange={(value) =>
									setBillingInterval(
										value as "month" | "year",
									)
								}
								data-test="price-table-interval-tabs"
							>
								<TabsList className="border-foreground/10">
									<TabsTrigger value="month">
										{t("pricing.monthly")}
									</TabsTrigger>
									<TabsTrigger value="year">
										{t("pricing.yearly")}
									</TabsTrigger>
								</TabsList>
							</Tabs>
						</div>
					)}
					<div
						className={cn(
							"grid grid-cols-1 gap-4",
							plans.length >= 2 && "@xl:grid-cols-2",
							plans.length >= 3 && "@3xl:grid-cols-3",
							plans.length >= 4 && "@4xl:grid-cols-4",
						)}
					>
						{plans.map(
							({
								title,
								description,
								cta,
								features,
								recommended,
								trialPeriod,
								price,
								monthlyPrice,
								yearlyPrice,
								to,
							}) => (
								<div
									key={title}
									className={cn(
										"relative rounded-3xl bg-card border p-6",
										recommended
											? "border-primary"
											: "border-primary/20",
									)}
									data-test="price-table-plan"
								>
									{recommended && (
										<div className="flex items-center justify-center absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 py-1 text-center font-semibold text-primary-foreground text-xs">
											<StarIcon className="mr-1.5 inline-block size-3" />
											{t("pricing.recommended")}
										</div>
									)}
									<div
										className={cn(
											"flex h-full flex-col justify-between gap-4",
										)}
									>
										<div>
											<h3 className="my-0 font-semibold text-2xl">
												{title}
											</h3>
											{description && (
												<div className="prose mt-2 text-foreground/60 text-sm">
													{description}
												</div>
											)}

											{!!features?.length && (
												<ul className="mt-4 grid list-none gap-2 text-sm">
													{features.map(
														(feature, key) => (
															<li
																key={key}
																className="flex items-center justify-start"
															>
																<CheckIcon className="mr-2 size-4 text-primary" />
																<span>
																	{feature}
																</span>
															</li>
														),
													)}
												</ul>
											)}

											{trialPeriod !== undefined &&
												trialPeriod > 0 && (
													<div className="mt-4 flex items-center justify-start font-medium text-primary text-sm opacity-80">
														<BadgePercentIcon className="mr-2 size-4" />
														{t(
															"pricing.trialPeriod",
															{
																days: trialPeriod,
															},
														)}
													</div>
												)}
										</div>

										<div>
											{hasPrice({
												price,
												monthlyPrice,
												yearlyPrice,
											}) && (
												<strong
													className="block font-medium text-2xl lg:text-3xl"
													data-test="price-table-plan-price"
												>
													{formatPrice(
														{
															price,
															monthlyPrice,
															yearlyPrice,
														},
														interval,
														(value) =>
															format.number(
																value,
																{
																	style: "currency",
																	currency:
																		"USD",
																},
															),
													)}
													{isRecurringPlan({
														monthlyPrice,
														yearlyPrice,
													}) && (
														<span className="font-normal text-xs opacity-60">
															/
															{interval ===
																"year" &&
															yearlyPrice != null
																? t(
																		"pricing.year",
																		{
																			count: 1,
																		},
																	)
																: t(
																		"pricing.month",
																		{
																			count: 1,
																		},
																	)}
														</span>
													)}
												</strong>
											)}

											{to.startsWith("/") ? (
												<Button
													className="mt-4 w-full"
													variant={
														recommended
															? "primary"
															: "secondary"
													}
													asChild
												>
													<LocaleLink href={to}>
														{cta}
														<ArrowRightIcon className="ml-2 size-4" />
													</LocaleLink>
												</Button>
											) : (
												<Button
													className="mt-4 w-full"
													variant={
														recommended
															? "primary"
															: "secondary"
													}
													asChild
												>
													<a href={to}>
														{cta}
														<ArrowRightIcon className="ml-2 size-4" />
													</a>
												</Button>
											)}
										</div>
									</div>
								</div>
							),
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
