import { createResource } from "frappe-ui"

import { employeeResource } from "./employee"

const transformOvertimeRequests = (data) =>
	data.map((request) => ({
		...request,
		doctype: "Overtime Request",
		employee_name: employeeResource.data.employee_name,
	}))

export const myOvertimeRequests = createResource({
	url: "frappe.client.get_list",
	params: {
		doctype: "Overtime Request",
		fields: [
			"name",
			"employee",
			"ot_type",
			"status",
			"workflow_state",
			"reason",
			"creation",
		],
		filters: {
			employee: employeeResource.data.name,
		},
		order_by: "creation desc",
		limit_page_length: 10,
	},
	auto: true,
	cache: "hrms:my_overtime_requests",
	transform: transformOvertimeRequests,
})
