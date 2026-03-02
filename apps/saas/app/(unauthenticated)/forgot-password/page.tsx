import { getTranslations } from "next-intl/server";
import { ForgotPasswordForm } from "@/modules/auth/components/ForgotPasswordForm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
	const t = await getTranslations("auth.forgotPassword");

	return {
		title: t("title"),
	};
}

export default function ForgotPasswordPage() {
	return <ForgotPasswordForm />;
}
