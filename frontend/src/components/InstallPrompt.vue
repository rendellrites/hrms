<template>
	<!-- Install PWA dialog -->
	<Dialog v-model="showDialog">
		<template #body-title>
			<h2 class="text-lg font-bold">{{ `${__("Install")} ${appName}` }}</h2>
		</template>
		<template #body-content>
			<div class="mb-4 flex items-center gap-3">
				<img
					v-if="appIcon"
					:src="appIcon"
					:alt="appName"
					class="h-12 w-12 rounded-xl object-contain"
				/>

				<div v-else class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
					<FeatherIcon name="download" class="h-6 w-6" />
				</div>

				<div class="font-medium">
					{{ appName }}
				</div>
			</div>
			<p>{{ __("Get the app on your device for easy access & a better experience!") }}</p>
		</template>
		<template #actions>
			<Button variant="solid" @click="() => install()" class="py-5 w-full">
				<template #prefix><FeatherIcon name="download" class="w-4" /></template>
				{{ __("Install") }}
			</Button>
		</template>
	</Dialog>

	<!-- iOS installation info message -->
	<Popover :show="iosInstallMessage" placement="bottom">
		<template #body>
			<div class="mb-4 flex items-center gap-3">
				<img
					v-if="appIcon"
					:src="appIcon"
					:alt="appName"
					class="h-12 w-12 rounded-xl object-contain"
				/>

				<div v-else class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
					<FeatherIcon name="download" class="h-6 w-6" />
				</div>

				<div class="font-medium">
					{{ appName }}
				</div>
			</div>
			<div
				class="mt-[calc(100vh-15rem)] flex flex-col gap-3 mx-2 rounded py-5 bg-blue-100 drop-shadow-xl"
			>
				<div class="flex flex-row text-center items-center justify-between mb-1 px-3">
					<span class="text-base text-gray-900 font-bold">
						{{ `${__("Install")} ${appName}` }}
					</span>
					<span class="inline-flex items-baseline">
						<FeatherIcon
							name="x"
							class="ml-auto h-4 w-4 text-gray-700"
							@click="iosInstallMessage = false"
						/>
					</span>
				</div>
				<div class="text-xs text-gray-800 px-3">
					<span class="flex flex-col gap-2">
						<span>
							{{ __("Get the app on your iPhone for easy access & a better experience") }}
						</span>
						<span class="inline-flex items-start whitespace-nowrap">
							<span>Tap&nbsp;</span>
							<FeatherIcon name="share" class="h-4 w-4 text-blue-600" />
							<span>&nbsp;and then "Add to Home Screen"</span>
						</span>
					</span>
				</div>
			</div>
		</template>
	</Popover>
</template>

<script setup>
import { ref, inject, computed } from "vue"

import { Dialog, Popover, FeatherIcon } from "frappe-ui"

const branding = inject("$branding", {})

const appName = computed(() => {
	return branding.application_name || "Frappe HR"
})

const appIcon = computed(() => {
	return branding.pwa_icon_192 || branding.application_logo || branding.login_logo || null
})

const installTitle = computed(() => {
	return `${__("Install")} ${appName.value}`
})

// Initialize deferredPrompt for use later to show browser install prompt.
const deferredPrompt = ref(null)
const showDialog = ref(false)
const iosInstallMessage = ref(false)

const isIos = () => {
	// Detects if device is on iOS
	const userAgent = window.navigator.userAgent.toLowerCase()
	return /iphone|ipad|ipod/.test(userAgent)
}

// Detects if device is in standalone mode
const isInStandaloneMode = () => "standalone" in window.navigator && window.navigator.standalone

// Checks if should display install popup notification:
if (isIos() && !isInStandaloneMode()) {
	iosInstallMessage.value = true
}

window.addEventListener("beforeinstallprompt", (e) => {
	// Prevent the mini-infobar from appearing on mobile
	e.preventDefault()
	// Stash the event so it can be triggered later.
	deferredPrompt.value = e
	if (isIos() && !isInStandaloneMode()) {
		iosInstallMessage.value = true
	} else {
		showDialog.value = true
	}
	// Optionally, send analytics event that PWA install promo was shown.
	console.log(`'beforeinstallprompt' event was fired.`)
})

window.addEventListener("appinstalled", () => {
	showDialog.value = false
	deferredPrompt.value = null
})

async function install() {
	deferredPrompt.value.prompt()
	showDialog.value = false
}
</script>
