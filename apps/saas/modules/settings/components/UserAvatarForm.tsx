"use client";
import { toastError, toastSuccess } from "@repo/ui/components/toast";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useTranslations } from "next-intl";
import { UserAvatarUpload } from "./UserAvatarUpload";

export function UserAvatarForm() {
	const t = useTranslations("settings.account.avatar");

	return (
		<SettingsItem title={t("title")} description={t("description")}>
			<UserAvatarUpload
				onSuccess={() => {
					toastSuccess(t("notifications.success"));
				}}
				onError={() => {
					toastError(t("notifications.error"));
				}}
			/>
		</SettingsItem>
	);
}
