import { config as authConfig } from "@repo/auth/config";
import { config as paymentsConfig } from "@repo/payments/config";
import { ConfirmationAlertProvider } from "@shared/components/ConfirmationAlertProvider";
import { orpc } from "@shared/lib/orpc-query-utils";
import { getServerQueryClient } from "@shared/lib/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import type { PropsWithChildren } from "react";
import { SessionProvider } from "@/modules/auth/components/SessionProvider";
import { sessionQueryKey } from "@/modules/auth/lib/api";
import { getOrganizationList, getSession } from "@/modules/auth/lib/server";
import { ActiveOrganizationProvider } from "@/modules/organizations/components/ActiveOrganizationProvider";
import { organizationListQueryKey } from "@/modules/organizations/lib/api";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AuthenticatedLayout({
	children,
}: PropsWithChildren) {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	const queryClient = getServerQueryClient();

	await queryClient.prefetchQuery({
		queryKey: sessionQueryKey,
		queryFn: () => session,
	});

	if (authConfig.organizations.enable) {
		await queryClient.prefetchQuery({
			queryKey: organizationListQueryKey,
			queryFn: getOrganizationList,
		});
	}

	if (paymentsConfig.billingAttachedTo === "user") {
		await queryClient.prefetchQuery(
			orpc.payments.listPurchases.queryOptions({
				input: {},
			}),
		);
	}

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<SessionProvider>
				<ActiveOrganizationProvider>
					<ConfirmationAlertProvider>
						{children}
					</ConfirmationAlertProvider>
				</ActiveOrganizationProvider>
			</SessionProvider>
		</HydrationBoundary>
	);
}
