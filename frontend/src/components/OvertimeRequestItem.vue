<template>
	<ListItem
		:isTeamRequest="props.isTeamRequest"
		:employee="props.doc.employee"
		:employeeName="props.doc.employee_name"
	>
		<template #left>
			<OvertimeIcon class="h-5 w-5 text-gray-500" />
			<div class="flex flex-col items-start gap-1.5 min-w-0">
				<div class="text-base font-normal text-gray-800">
					{{ __(props.doc.ot_type) }}
				</div>
				<div class="text-xs font-normal text-gray-500 truncate max-w-48">
					<span>{{ dayjs(props.doc.creation).format("D MMM YYYY") }}</span>
					<span v-if="props.doc.reason" class="whitespace-pre"> &middot; </span>
					<span v-if="props.doc.reason">{{ props.doc.reason }}</span>
				</div>
			</div>
		</template>
		<template #right>
			<Badge
				variant="outline"
				:theme="colorMap[status] || 'gray'"
				:label="__(status)"
				size="md"
			/>
			<FeatherIcon name="chevron-right" class="h-5 w-5 text-gray-500" />
		</template>
	</ListItem>
</template>

<script setup>
import { computed, inject } from "vue"
import { Badge, FeatherIcon } from "frappe-ui"

import ListItem from "@/components/ListItem.vue"
import OvertimeIcon from "@/components/icons/OvertimeIcon.vue"

const props = defineProps({
	doc: {
		type: Object,
		required: true,
	},
	isTeamRequest: {
		type: Boolean,
		default: false,
	},
	workflowStateField: {
		type: String,
		required: false,
	},
})

const __ = inject("$translate")
const dayjs = inject("$dayjs")

const status = computed(() => {
	if (props.workflowStateField) return props.doc[props.workflowStateField]
	return props.doc.workflow_state || props.doc.status || "Draft"
})

const colorMap = {
	Draft: "gray",
	"Pending Manager Approval": "orange",
	"Pending HR Approval": "orange",
	Pending: "orange",
	Approved: "green",
	Payroll: "blue",
	Rejected: "red",
}
</script>
