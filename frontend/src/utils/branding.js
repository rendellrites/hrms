import { frappeRequest } from "frappe-ui"

const DEFAULT_BRANDING = {
	enabled: false,
	application_name: "Frappe HR",
	short_name: "Frappe HR",
	primary_color: "#171717",
	background_color: "#ffffff",
	application_logo: null,
	login_logo: null,
	favicon: null,
}

export async function loadBrandSettings() {
	try {
		const response = await frappeRequest({
			url: "/api/method/legionerpapp.api.branding.get_brand_settings",
			method: "GET",
		})

		const branding = response?.message ?? response

		if (!branding?.enabled) {
			return DEFAULT_BRANDING
		}

		return {
			...DEFAULT_BRANDING,
			...branding,
		}
	} catch (error) {
		console.error("Failed to load Brand Settings", error)
		return DEFAULT_BRANDING
	}
}

export function applyBrandSettings(branding) {
	if (!branding?.enabled) return

	if (branding.application_name) {
		document.title = branding.application_name
	}

	if (branding.primary_color) {
		document.documentElement.style.setProperty(
			"--brand-primary",
			branding.primary_color
		)

		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute("content", branding.primary_color)
	}

	if (branding.background_color) {
		document.documentElement.style.setProperty(
			"--brand-background",
			branding.background_color
		)
	}

	if (branding.favicon) {
		updateFavicon(branding.favicon)
	}
}

function updateFavicon(url) {
	let favicon = document.querySelector("link[rel~='icon']")

	if (!favicon) {
		favicon = document.createElement("link")
		favicon.rel = "icon"
		document.head.appendChild(favicon)
	}

	favicon.href = url
}