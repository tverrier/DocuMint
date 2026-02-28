import { AuthWrapper } from "@shared/components/AuthWrapper";
import type { PropsWithChildren } from "react";
import { SessionProvider } from "@/modules/auth/components/SessionProvider";

export default async function AuthLayout({ children }: PropsWithChildren) {
	return (
		<SessionProvider>
			<AuthWrapper>{children}</AuthWrapper>
		</SessionProvider>
	);
}
