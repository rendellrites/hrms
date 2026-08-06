const routes = [
	{
		name: "OvertimeRequestListView",
		path: "/overtime-requests",
		component: () => import("@/views/overtime/OvertimeRequestList.vue"),
	},
	{
		name: "OvertimeRequestFormView",
		path: "/overtime-requests/new",
		component: () => import("@/views/overtime/OvertimeRequestForm.vue"),
	},
	{
		name: "OvertimeRequestDetailView",
		path: "/overtime-requests/:id",
		props: true,
		component: () => import("@/views/overtime/OvertimeRequestForm.vue"),
	},
]

export default routes
