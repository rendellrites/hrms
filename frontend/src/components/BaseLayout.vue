<template>
	<ion-page>
		<ion-header class="ion-no-border">
			<div class="w-full sm:w-96">
				<div class="flex flex-col bg-white shadow-sm p-4">
					<div class="flex flex-row justify-between items-center">
						<div class="flex flex-row items-center gap-2">
							<h1>
								{{ branding.application_name || __("Frappe HR") }}
							</h1>
						</div>
						<div class="flex flex-row items-center gap-3 ml-auto">
							<button
								class="flex flex-col items-center"
								type="button"
								:aria-label="__('Refresh')"
								:title="__('Refresh')"
								@click="refreshPage"
							>
								<FeatherIcon name="refresh-cw" class="h-5 w-5" />
							</button>
							<router-link
								:to="{ name: 'Notifications' }"
								v-slot="{ navigate }"
								class="flex flex-col items-center"
							>
								<span class="relative inline-block" @click="navigate">
									<FeatherIcon name="bell" class="h-6 w-6" />
									<span
										v-if="unreadNotificationsCount.data"
										class="absolute top-0 right-0.5 inline-block w-2 h-2 bg-red-600 rounded-full border border-white"
									>
									</span>
								</span>
							</router-link>
							<router-link :to="{ name: 'Profile' }" class="flex flex-col items-center">
								<Avatar :image="user.data.user_image" :label="user.data.first_name" size="xl" />
							</router-link>
						</div>
					</div>
				</div>
			</div>
		</ion-header>

		<ion-content class="ion-no-padding">
			<div class="flex flex-col h-screen w-screen sm:w-96">
				<slot name="body"></slot>
			</div>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonHeader, IonContent, IonPage } from "@ionic/vue"
import { FeatherIcon, Avatar } from "frappe-ui"

import { unreadNotificationsCount } from "@/data/notifications"

import { inject } from "vue"

const user = inject("$user")
const branding = inject("$branding", {})
const __ = inject("$translate")

const props = defineProps({
	pageTitle: {
		type: String,
		required: false,
		default: "",
	},
})

function refreshPage() {
	window.location.reload()
}
</script>
