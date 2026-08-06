<template>
	<ion-page>
		<ion-content :fullscreen="true">
			<FormView
				v-if="formFields.data"
				doctype="Overtime Request"
				v-model="overtimeRequest"
				:fields="formFields.data"
				:id="props.id"
				:tabbedView="true"
				:tabs="tabs"
				@validateForm="validateForm"
			>
				<template #attendance_details="{ isFormReadOnly }">
					<OvertimeDetailsTable
						:overtimeRequest="overtimeRequest"
						:isReadOnly="isReadOnly || isFormReadOnly"
						@addDetail="addDetail"
						@updateDetail="updateDetail"
						@deleteDetail="deleteDetail"
					/>
				</template>
			</FormView>
		</ion-content>
	</ion-page>
</template>

<script setup>
import { IonContent, IonPage } from "@ionic/vue"
import { createResource } from "frappe-ui"
import { inject, ref, watch } from "vue"

import FormView from "@/components/FormView.vue"
import OvertimeDetailsTable from "@/components/OvertimeDetailsTable.vue"

const employee = inject("$employee")

const props = defineProps({
	id: {
		type: String,
		required: false,
	},
})

const tabs = [{ name: "Overtime Details", lastField: "attendance_details" }]
const isReadOnly = ref(false)
const overtimeRequest = ref({
	employee: employee.data.name,
	ot_type: "Regular Overtime",
	attendance_details: [],
})

const formFields = createResource({
	url: "hrms.api.get_doctype_fields",
	params: { doctype: "Overtime Request" },
	auto: true,
	transform(data) {
		return data.filter((field) =>
			["ot_type", "reason", "attendance_details"].includes(field.fieldname)
		)
	},
})

watch(
	() => overtimeRequest.value.employee,
	(employeeId) => {
		if (props.id && employeeId && employeeId !== employee.data.name) {
			formFields.data?.forEach((field) => (field.read_only = true))
			isReadOnly.value = true
		}
	}
)

function addDetail(item) {
	if (!overtimeRequest.value.attendance_details) {
		overtimeRequest.value.attendance_details = []
	}
	overtimeRequest.value.attendance_details.push(item)
}

function updateDetail(item, index) {
	overtimeRequest.value.attendance_details[index] = item
}

function deleteDetail(index) {
	overtimeRequest.value.attendance_details.splice(index, 1)
}

function validateForm() {
	overtimeRequest.value.employee = employee.data.name
}
</script>
