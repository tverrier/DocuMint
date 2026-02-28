export const config = {
	// the name of the app
	appName: "supastarter for Next.js Demo",

	// the link to the documentation app (if not defined, the documentation link will not be shown in the app)
	docsUrl: process.env.NEXT_PUBLIC_DOCS_URL as string | undefined,

	saasUrl: process.env.NEXT_PUBLIC_SAAS_URL as string | undefined,

	// the themes that should be available in the app
	enabledThemes: ["light", "dark"],
	// the default theme
	defaultTheme: "light",
} as const;
