import { config } from "@repo/i18n/config";
import { SettingsList } from "@shared/components/SettingsList";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getSession } from "@/modules/auth/lib/server";
import { ChangeEmailForm } from "@/modules/settings/components/ChangeEmailForm";
import { ChangeNameForm } from "@/modules/settings/components/ChangeNameForm";
import { UserAvatarForm } from "@/modules/settings/components/UserAvatarForm";
import { UserLanguageForm } from "@/modules/settings/components/UserLanguageForm";

export async function generateMetadata() {
	const t = await getTranslations();

	return {
		title: t("settings.account.title"),
	};
}

export default async function AccountSettingsPage() {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	return (
		<SettingsList>
			<UserAvatarForm />
			{Object.keys(config.locales).length > 1 && <UserLanguageForm />}
			<ChangeNameForm />
			<ChangeEmailForm />
		</SettingsList>
	);
}
