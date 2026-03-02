import { config } from "@repo/auth/config";
import { SettingsList } from "@shared/components/SettingsList";
import { getServerQueryClient } from "@shared/lib/server";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
	userAccountQueryKey,
	userPasskeyQueryKey,
} from "@/modules/auth/lib/api";
import {
	getSession,
	getUserAccounts,
	getUserPasskeys,
} from "@/modules/auth/lib/server";
import { ActiveSessionsBlock } from "@/modules/settings/components/ActiveSessionsBlock";
import { ChangePasswordForm } from "@/modules/settings/components/ChangePassword";
import { ConnectedAccountsBlock } from "@/modules/settings/components/ConnectedAccountsBlock";
import { PasskeysBlock } from "@/modules/settings/components/PasskeysBlock";
import { SetPasswordForm } from "@/modules/settings/components/SetPassword";
import { TwoFactorBlock } from "@/modules/settings/components/TwoFactorBlock";

export async function generateMetadata() {
	const t = await getTranslations("settings.account.security");

	return {
		title: t("title"),
	};
}

export default async function AccountSettingsPage() {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	const userAccounts = await getUserAccounts();

	const userHasPassword = userAccounts?.some(
		(account) => account.providerId === "credential",
	);

	const queryClient = getServerQueryClient();

	await queryClient.prefetchQuery({
		queryKey: userAccountQueryKey,
		queryFn: () => getUserAccounts(),
	});

	if (config.enablePasskeys) {
		await queryClient.prefetchQuery({
			queryKey: userPasskeyQueryKey,
			queryFn: () => getUserPasskeys(),
		});
	}

	return (
		<SettingsList>
			{config.enablePasswordLogin &&
				(userHasPassword ? (
					<ChangePasswordForm />
				) : (
					<SetPasswordForm />
				))}
			{config.enableSocialLogin && <ConnectedAccountsBlock />}
			{config.enablePasskeys && <PasskeysBlock />}
			{config.enableTwoFactor && <TwoFactorBlock />}
			<ActiveSessionsBlock />
		</SettingsList>
	);
}
