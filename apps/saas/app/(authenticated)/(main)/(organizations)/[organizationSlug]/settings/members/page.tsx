import { isOrganizationAdmin } from "@repo/auth/lib/helper";
import { SettingsList } from "@shared/components/SettingsList";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getActiveOrganization, getSession } from "@/modules/auth/lib/server";
import { InviteMemberForm } from "@/modules/organizations/components/InviteMemberForm";
import { OrganizationMembersBlock } from "@/modules/organizations/components/OrganizationMembersBlock";
export async function generateMetadata() {
	const t = await getTranslations("organizations.settings");

	return {
		title: t("title"),
	};
}

export default async function OrganizationSettingsPage({
	params,
}: {
	params: Promise<{ organizationSlug: string }>;
}) {
	const session = await getSession();
	const { organizationSlug } = await params;
	const organization = await getActiveOrganization(organizationSlug);

	if (!organization) {
		return notFound();
	}

	return (
		<SettingsList>
			{isOrganizationAdmin(organization, session?.user) && (
				<InviteMemberForm organizationId={organization.id} />
			)}
			<OrganizationMembersBlock organizationId={organization.id} />
		</SettingsList>
	);
}
