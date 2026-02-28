import { FaqSection } from "@home/components/FaqSection";
import { Features } from "@home/components/Features";
import { Hero } from "@home/components/Hero";
import { Newsletter } from "@home/components/Newsletter";
import { PricingSection } from "@home/components/PricingSection";
import { setRequestLocale } from "next-intl/server";

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<>
			<Hero />
			<Features />
			<PricingSection />
			<FaqSection />
			<Newsletter />
		</>
	);
}
