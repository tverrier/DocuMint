"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@repo/auth/client";
import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
import { toastError, toastSuccess } from "@repo/ui/components/toast";
import { SettingsItem } from "@shared/components/SettingsItem";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSession } from "@/modules/auth/hooks/use-session";

const formSchema = z.object({
	email: z.email(),
});

export function ChangeEmailForm() {
	const { user, reloadSession } = useSession();
	const t = useTranslations("settings.account.changeEmail");
	const tSettings = useTranslations("settings");

	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: user?.email ?? "",
		},
	});

	const onSubmit = form.handleSubmit(async ({ email }) => {
		const { error } = await authClient.changeEmail({
			newEmail: email,
		});

		if (error) {
			toastError(t("notifications.error"));
			return;
		}

		toastSuccess(t("notifications.success"));

		reloadSession();
	});

	return (
		<SettingsItem title={t("title")} description={t("description")}>
			<form
				onSubmit={(e) => {
					e.preventDefault();
					onSubmit();
				}}
			>
				<Input type="email" {...form.register("email")} />

				<div className="mt-4 flex justify-end">
					<Button
						type="submit"
						loading={form.formState.isSubmitting}
						disabled={
							!(
								form.formState.isValid &&
								form.formState.dirtyFields.email
							)
						}
					>
						{tSettings("save")}
					</Button>
				</div>
			</form>
		</SettingsItem>
	);
}
