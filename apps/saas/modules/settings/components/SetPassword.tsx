"use client";
import { authClient } from "@repo/auth/client";
import { Button } from "@repo/ui/components/button";
import { toastError, toastSuccess } from "@repo/ui/components/toast";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useSession } from "@/modules/auth/hooks/use-session";

export function SetPasswordForm() {
	const t = useTranslations("settings.account.security.setPassword");
	const { user } = useSession();
	const [submitting, setSubmitting] = useState(false);

	const onSubmit = async () => {
		if (!user) {
			return;
		}

		setSubmitting(true);

		await authClient.requestPasswordReset(
			{
				email: user.email,
				redirectTo: `${window.location.origin}/auth/reset-password`,
			},
			{
				onSuccess: () => {
					toastSuccess(t("notifications.success"));
				},
				onError: () => {
					toastError(t("notifications.error"));
				},
				onResponse: () => {
					setSubmitting(false);
				},
			},
		);
	};

	return (
		<SettingsItem title={t("title")} description={t("description")}>
			<div className="flex justify-end">
				<Button type="submit" loading={submitting} onClick={onSubmit}>
					{t("submit")}
				</Button>
			</div>
		</SettingsItem>
	);
}
