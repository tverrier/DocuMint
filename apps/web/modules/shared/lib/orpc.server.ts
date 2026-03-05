import "server-only";

import { createRouterClient } from "@orpc/server";
import { router } from "@repo/api";
import type { ApiRouterClient } from "@repo/api/orpc/router";
import { headers } from "next/headers";

/**
 * Server-side oRPC client that calls the router directly (no HTTP).
 * Used during SSR to avoid extra network round-trips.
 * Set via instrumentation.ts; fallback in orpc-client uses HTTP client.
 */
globalThis.$orpcClient = createRouterClient(router, {
	context: async () => ({
		headers: await headers(),
	}),
}) as ApiRouterClient;
