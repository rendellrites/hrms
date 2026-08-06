<template>
	<div class="flex flex-row justify-between items-center mt-2">
		<div>
			<h2 class="text-base font-semibold text-gray-800">{{ __("Attendance Details") }}</h2>
			<p class="text-xs text-gray-500 mt-1">
				{{ __("Add the date and actual overtime hours") }}
			</p>
		</div>
		<div class="flex flex-row gap-3 items-center">
			<span class="text-sm font-semibold text-gray-800">{{ totalHours.toFixed(2) }}h</span>
			<Button
				v-if="!props.isReadOnly"
				class="text-sm"
				icon="plus"
				variant="subtle"
				aria-label="Add Overtime Hours"
				@click="openModal()"
			/>
		</div>
	</div>

	<div
		v-if="props.overtimeRequest.attendance_details?.length"
		class="flex flex-col bg-white mt-4 rounded border overflow-hidden"
	>
		<div
			v-for="(item, index) in props.overtimeRequest.attendance_details"
			:key="item.name || index"
			class="flex flex-row p-3.5 items-center justify-between cursor-pointer"
			:class="index !== props.overtimeRequest.attendance_details.length - 1 && 'border-b'"
			@click="openModal(item, index)"
		>
			<div class="flex flex-col gap-1.5">
				<div class="text-base font-normal text-gray-800">
					{{ dayjs(item.attendance_date).format("D MMM YYYY") }}
				</div>
				<div class="text-xs text-gray-500">
					{{ formatTime(item.start_time) }} - {{ formatTime(item.end_time) }}
				</div>
			</div>
			<div class="flex flex-row items-center gap-2">
				<span class="text-sm font-medium text-gray-700">
					{{ Number(item.total_hours || 0).toFixed(2) }}h
				</span>
				<FeatherIcon name="chevron-right" class="h-5 w-5 text-gray-500" />
			</div>
		</div>
	</div>
	<EmptyState
		v-else
		:message="__('No overtime hours added')"
		:isTableField="true"
	/>

	<CustomIonModal :isOpen="isModalOpen" @didDismiss="resetSelectedItem()">
		<template #actionSheet>
			<div class="bg-white w-full flex flex-col items-center justify-center pb-5">
				<div class="w-full pt-8 pb-5 border-b text-center">
					<span class="text-gray-900 font-bold text-lg">{{ modalTitle }}</span>
				</div>
				<div class="w-full flex flex-col gap-5 p-4">
					<FormField
						fieldtype="Date"
						fieldname="attendance_date"
						:label="__('Attendance Date')"
						:reqd="true"
						:readOnly="props.isReadOnly"
						v-model="detail.attendance_date"
					/>

					<div class="grid grid-cols-2 gap-3">
						<div class="flex flex-col gap-1.5">
							<label
								for="overtime-start-time"
								class="text-sm leading-5 text-gray-700 after:content-['_*'] after:text-red-600"
							>
								{{ __("Start Time") }}
							</label>
							<input
								id="overtime-start-time"
								type="time"
								:value="formatTime(detail.start_time)"
								class="h-8 w-full rounded border border-gray-300 bg-white px-2 text-base text-gray-800 outline-none focus:border-gray-500 disabled:bg-gray-100"
								:disabled="props.isReadOnly"
								@input="(event) => (detail.start_time = event.target.value)"
							/>
						</div>
						<div class="flex flex-col gap-1.5">
							<label
								for="overtime-end-time"
								class="text-sm leading-5 text-gray-700 after:content-['_*'] after:text-red-600"
							>
								{{ __("End Time") }}
							</label>
							<input
								id="overtime-end-time"
								type="time"
								:value="formatTime(detail.end_time)"
								class="h-8 w-full rounded border border-gray-300 bg-white px-2 text-base text-gray-800 outline-none focus:border-gray-500 disabled:bg-gray-100"
								:disabled="props.isReadOnly"
								@input="(event) => (detail.end_time = event.target.value)"
							/>
						</div>
					</div>

					<div class="flex items-center justify-between rounded bg-gray-100 p-3">
						<span class="text-sm text-gray-600">{{ __("Total Hours") }}</span>
						<span class="font-semibold text-gray-900">{{ detailHours.toFixed(2) }}h</span>
					</div>

					<ErrorMessage :message="validationMessage" />

					<div
						v-if="!props.isReadOnly"
						class="flex w-full flex-row items-center justify-between gap-3"
					>
						<Button
							v-if="editingIndex !== null"
							class="border-red-600 text-red-600 py-5 text-sm"
							variant="outline"
							theme="red"
							@click="deleteDetail()"
						>
							<template #prefix>
								<FeatherIcon name="trash" class="w-4" />
							</template>
							{{ __("Delete") }}
						</Button>
						<Button
							variant="solid"
							class="w-full py-5 text-sm disabled:bg-gray-700 disabled:text-white"
							:disabled="!isDetailValid"
							@click="saveDetail()"
						>
							<template #prefix>
								<FeatherIcon :name="editingIndex === null ? 'plus' : 'check'" class="w-4" />
							</template>
							{{ editingIndex === null ? __("Add Overtime") : __("Update Overtime") }}
						</Button>
					</div>
				</div>
			</div>
		</template>
	</CustomIonModal>
</template>

<script setup>
import { computed, inject, ref } from "vue"
import { ErrorMessage, FeatherIcon } from "frappe-ui"

import CustomIonModal from "@/components/CustomIonModal.vue"
import EmptyState from "@/components/EmptyState.vue"
import FormField from "@/components/FormField.vue"

const props = defineProps({
	overtimeRequest: {
		type: Object,
		required: true,
	},
	isReadOnly: {
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits(["add-detail", "update-detail", "delete-detail"])
const __ = inject("$translate")
const dayjs = inject("$dayjs")

const detail = ref({})
const editingIndex = ref(null)
const isModalOpen = ref(false)

const detailHours = computed(() => calculateHours(detail.value.start_time, detail.value.end_time))
const totalHours = computed(() =>
	(props.overtimeRequest.attendance_details || []).reduce(
		(total, item) => total + Number(item.total_hours || 0),
		0
	)
)
const isDetailValid = computed(
	() =>
		Boolean(detail.value.attendance_date) &&
		Boolean(detail.value.start_time) &&
		Boolean(detail.value.end_time) &&
		detailHours.value > 0
)
const validationMessage = computed(() => {
	if (!detail.value.start_time || !detail.value.end_time) return ""
	if (detailHours.value <= 0) return __("Start Time and End Time must define a valid duration")
	return ""
})
const modalTitle = computed(() => {
	if (props.isReadOnly) return __("Overtime Hours")
	return editingIndex.value === null ? __("Add Overtime Hours") : __("Edit Overtime Hours")
})

function openModal(item, index = null) {
	detail.value = item ? { ...item } : {}
	editingIndex.value = index
	isModalOpen.value = true
}

function saveDetail() {
	if (!isDetailValid.value) return

	const value = {
		...detail.value,
		total_hours: detailHours.value,
	}

	if (editingIndex.value === null) emit("add-detail", value)
	else emit("update-detail", value, editingIndex.value)

	resetSelectedItem()
}

function deleteDetail() {
	emit("delete-detail", editingIndex.value)
	resetSelectedItem()
}

function resetSelectedItem() {
	detail.value = {}
	editingIndex.value = null
	isModalOpen.value = false
}

function formatTime(value) {
	return String(value || "").split(":").slice(0, 2).join(":")
}

function calculateHours(startTime, endTime) {
	const start = timeToMinutes(startTime)
	let end = timeToMinutes(endTime)

	if (start === null || end === null || start === end) return 0
	if (end < start) end += 24 * 60

	return Number(((end - start) / 60).toFixed(2))
}

function timeToMinutes(value) {
	if (!value) return null
	const [hours, minutes] = String(value).split(":").map(Number)
	if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null
	return hours * 60 + minutes
}
</script>
