import { Alert, AlertDescription, AlertTitle } from "@repo/ui/components/alert";
import { MailCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";

export function OrganizationInvitationAlert({
	className,
}: {
	className?: string;
}) {
	const t = useTranslations("organizations.invitationAlert");
	return (
		<Alert variant="primary" className={className}>
			<MailCheckIcon />
			<AlertTitle>{t("title")}</AlertTitle>
			<AlertDescription>{t("description")}</AlertDescription>
		</Alert>
	);
}
