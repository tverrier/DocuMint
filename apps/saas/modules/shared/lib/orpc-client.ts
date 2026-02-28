import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ApiRouterClient } from "@repo/api/orpc/router";

declare global {
	var $orpcClient: ApiRouterClient | undefined;
}

const link = new RPCLink({
	url: () => {
		if (typeof window === "undefined") {
			throw new Error("RPCLink is not allowed on the server side.");
		}
		return `${window.location.origin}/api/rpc`;
	},
	headers: async () => ({}),
	interceptors: [
		onError((error) => {
			if (error instanceof Error && error.name === "AbortError") {
				return;
			}

			console.error(error);
		}),
	],
});

/**
 * Fallback to client-side client if server-side client is not available.
 * During SSR, use the server-side client from orpc.server.ts for direct router calls.
 */
export const orpcClient: ApiRouterClient =
	globalThis.$orpcClient ?? createORPCClient(link);
