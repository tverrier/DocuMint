"use client";

import { authClient } from "@repo/auth/client";
import { Button } from "@repo/ui/components/button";
import { toastError, toastSuccess } from "@repo/ui/components/toast";
import { useConfirmationAlert } from "@shared/components/ConfirmationAlertProvider";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useSession } from "@/modules/auth/hooks/use-session";

export function DeleteAccountForm() {
	const t = useTranslations("settings.account.deleteAccount");
	const { reloadSession } = useSession();
	const { confirm } = useConfirmationAlert();

	const deleteUserMutation = useMutation({
		mutationFn: async () => {
			const { error } = await authClient.deleteUser({});

			if (error) {
				throw error;
			}
		},
		onSuccess: () => {
			toastSuccess(t("notifications.success"));
			reloadSession();
		},
		onError: () => {
			toastError(t("notifications.error"));
		},
	});

	const confirmDelete = () => {
		confirm({
			title: t("title"),
			message: t("confirmation"),
			onConfirm: async () => {
				await deleteUserMutation.mutateAsync();
			},
		});
	};

	return (
		<SettingsItem danger title={t("title")} description={t("description")}>
			<div className="mt-4 flex justify-end">
				<Button variant="destructive" onClick={() => confirmDelete()}>
					{t("submit")}
				</Button>
			</div>
		</SettingsItem>
	);
}
