import type { AuthClientErrorCodes } from "@repo/auth/client";
import { useTranslations } from "next-intl";

export function useAuthErrorMessages() {
	const t = useTranslations("auth.errors");

	const authErrorMessages: Partial<
		Record<keyof AuthClientErrorCodes, string>
	> = {
		INVALID_EMAIL_OR_PASSWORD: t("invalidEmailOrPassword"),
		USER_NOT_FOUND: t("userNotFound"),
		FAILED_TO_CREATE_USER: t("failedToCreateUser"),
		FAILED_TO_CREATE_SESSION: t("failedToCreateSession"),
		FAILED_TO_UPDATE_USER: t("failedToUpdateUser"),
		FAILED_TO_GET_SESSION: t("failedToGetSession"),
		INVALID_PASSWORD: t("invalidPassword"),
		INVALID_EMAIL: t("invalidEmail"),
		INVALID_TOKEN: t("invalidToken"),
		CREDENTIAL_ACCOUNT_NOT_FOUND: t("credentialAccountNotFound"),
		EMAIL_CAN_NOT_BE_UPDATED: t("emailCanNotBeUpdated"),
		EMAIL_NOT_VERIFIED: t("emailNotVerified"),
		FAILED_TO_GET_USER_INFO: t("failedToGetUserInfo"),
		ID_TOKEN_NOT_SUPPORTED: t("idTokenNotSupported"),
		PASSWORD_TOO_LONG: t("passwordTooLong"),
		PASSWORD_TOO_SHORT: t("passwordTooShort"),
		PROVIDER_NOT_FOUND: t("providerNotFound"),
		SOCIAL_ACCOUNT_ALREADY_LINKED: t("socialAccountAlreadyLinked"),
		USER_EMAIL_NOT_FOUND: t("userEmailNotFound"),
		USER_ALREADY_EXISTS: t("userAlreadyExists"),
		USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: t(
			"userAlreadyExistsUseAnotherEmail",
		),
		INVALID_INVITATION: t("invalidInvitation"),
		SESSION_EXPIRED: t("sessionExpired"),
		FAILED_TO_UNLINK_LAST_ACCOUNT: t("failedToUnlinkLastAccount"),
		ACCOUNT_NOT_FOUND: t("accountNotFound"),
	};

	const getAuthErrorMessage = (errorCode: string | undefined) => {
		return (
			authErrorMessages[errorCode as keyof typeof authErrorMessages] ||
			t("unknown")
		);
	};

	return {
		getAuthErrorMessage,
	};
}
