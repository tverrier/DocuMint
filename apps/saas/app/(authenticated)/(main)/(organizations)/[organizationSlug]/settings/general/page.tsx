import { SettingsList } from "@shared/components/SettingsList";
import { getTranslations } from "next-intl/server";
import { ChangeOrganizationNameForm } from "@/modules/organizations/components/ChangeOrganizationNameForm";
import { OrganizationLogoForm } from "@/modules/organizations/components/OrganizationLogoForm";

export async function generateMetadata() {
	const t = await getTranslations("organizations.settings");

	return {
		title: t("title"),
	};
}

export default function OrganizationSettingsPage() {
	return (
		<SettingsList>
			<OrganizationLogoForm />
			<ChangeOrganizationNameForm />
		</SettingsList>
	);
}
