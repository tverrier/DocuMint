"use client";

import { authClient } from "@repo/auth/client";
import { Button } from "@repo/ui/components/button";
import { toastError, toastSuccess } from "@repo/ui/components/toast";
import { useConfirmationAlert } from "@shared/components/ConfirmationAlertProvider";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useRouter } from "@shared/hooks/router";
import { useTranslations } from "next-intl";
import { useActiveOrganization } from "@/modules/organizations/hooks/use-active-organization";
import { useOrganizationListQuery } from "@/modules/organizations/lib/api";

export function DeleteOrganizationForm() {
	const t = useTranslations("organizations.settings.deleteOrganization");
	const tSettings = useTranslations("organizations.settings");
	const router = useRouter();
	const { confirm } = useConfirmationAlert();
	const { refetch: reloadOrganizations } = useOrganizationListQuery();
	const { activeOrganization, setActiveOrganization } =
		useActiveOrganization();

	if (!activeOrganization) {
		return null;
	}

	const handleDelete = async () => {
		confirm({
			title: t("title"),
			message: t("confirmation"),
			destructive: true,
			onConfirm: async () => {
				const { error } = await authClient.organization.delete({
					organizationId: activeOrganization.id,
				});

				if (error) {
					toastError(
						tSettings("notifications.organizationNotDeleted"),
					);
					return;
				}

				toastSuccess(tSettings("notifications.organizationDeleted"));
				await setActiveOrganization(null);
				await reloadOrganizations();
				router.replace("/");
			},
		});
	};

	return (
		<SettingsItem danger title={t("title")} description={t("description")}>
			<div className="mt-4 flex justify-end">
				<Button variant="destructive" onClick={handleDelete}>
					{t("submit")}
				</Button>
			</div>
		</SettingsItem>
	);
}
