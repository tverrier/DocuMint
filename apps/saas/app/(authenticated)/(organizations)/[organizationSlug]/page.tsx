import { PageHeader } from "@shared/components/PageHeader";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getActiveOrganization } from "@/modules/auth/lib/server";
import OrganizationStart from "@/modules/organizations/components/OrganizationStart";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ organizationSlug: string }>;
}) {
	const { organizationSlug } = await params;

	const activeOrganization = await getActiveOrganization(
		organizationSlug as string,
	);

	return {
		title: activeOrganization?.name,
	};
}

export default async function OrganizationPage({
	params,
}: {
	params: Promise<{ organizationSlug: string }>;
}) {
	const { organizationSlug } = await params;
	const t = await getTranslations("organizations.start");

	const activeOrganization = await getActiveOrganization(
		organizationSlug as string,
	);

	if (!activeOrganization) {
		return notFound();
	}

	return (
		<div>
			<PageHeader
				title={activeOrganization.name}
				subtitle={t("subtitle")}
			/>

			<OrganizationStart />
		</div>
	);
}
