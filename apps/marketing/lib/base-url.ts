export function getBaseUrl() {
	if (process.env.NEXT_PUBLIC_MARKETING_URL) {
		return process.env.NEXT_PUBLIC_MARKETING_URL;
	}
	if (process.env.NEXT_PUBLIC_VERCEL_URL) {
		return `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`;
	}
	return `http://localhost:${process.env.PORT ?? 3001}`;
}
