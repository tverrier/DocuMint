import { getTranslations } from "next-intl/server";
import { ResetPasswordForm } from "@/modules/auth/components/ResetPasswordForm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
	const t = await getTranslations("auth.resetPassword");

	return {
		title: t("title"),
	};
}

export default function ResetPasswordPage() {
	return <ResetPasswordForm />;
}
