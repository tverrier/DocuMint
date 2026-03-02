import type { OrganizationMemberRole } from "@repo/auth";
import { useTranslations } from "next-intl";

export function useOrganizationMemberRoles() {
	const t = useTranslations("organizations.roles");

	return {
		member: t("member"),
		owner: t("owner"),
		admin: t("admin"),
	} satisfies Record<OrganizationMemberRole, string>;
}
