<template>
	<div class="flex flex-col bg-white mt-3 rounded border overflow-hidden w-full">
		<div
			v-for="(item, index) in props.doc.attendance_details"
			:key="item.name || index"
			class="flex items-center justify-between p-3"
			:class="index !== props.doc.attendance_details.length - 1 && 'border-b'"
		>
			<div class="flex flex-col gap-1">
				<span class="text-sm text-gray-800">
					{{ dayjs(item.attendance_date).format("D MMM YYYY") }}
				</span>
				<span class="text-xs text-gray-500">
					{{ formatTime(item.start_time) }} - {{ formatTime(item.end_time) }}
				</span>
			</div>
			<span class="text-sm font-medium text-gray-700">
				{{ Number(item.total_hours || 0).toFixed(2) }}h
			</span>
		</div>
	</div>
</template>

<script setup>
import { inject } from "vue"

const props = defineProps({
	doc: {
		type: Object,
		required: true,
	},
})

const dayjs = inject("$dayjs")

function formatTime(value) {
	return String(value || "").split(":").slice(0, 2).join(":")
}
</script>
