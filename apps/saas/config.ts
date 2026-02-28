export const config = {
	// the name of the app
	appName: "supastarter for Next.js Demo",

	// the link to the documentation app (if not defined, the documentation link will not be shown in the app)
	docsUrl: process.env.NEXT_PUBLIC_DOCS_URL as string | undefined,

	// marketing url
	marketingUrl: process.env.NEXT_PUBLIC_MARKETING_URL as string | undefined,

	// the themes that should be available in the app
	enabledThemes: ["light", "dark"],
	// the default theme
	defaultTheme: "light",

	// whether the sidebar layout should be used
	useSidebarLayout: true,

	// the redirect path after sign in
	redirectAfterSignIn: "/",

	// the redirect path after logout
	redirectAfterLogout: "/login",
} as const;
