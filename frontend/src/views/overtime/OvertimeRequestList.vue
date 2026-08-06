<template>
	<ion-page>
		<ListView
			doctype="Overtime Request"
			:pageTitle="__('Overtime Request History')"
			:fields="OVERTIME_REQUEST_LIST_FIELDS"
			:filterConfig="FILTER_CONFIG"
		/>
	</ion-page>
</template>

<script setup>
import { IonPage } from "@ionic/vue"
import { inject } from "vue"

import ListView from "@/components/ListView.vue"

const __ = inject("$translate")

const OVERTIME_REQUEST_LIST_FIELDS = [
	"name",
	"employee",
	"ot_type",
	"reason",
	"status",
	"creation",
]

const FILTER_CONFIG = [
	{
		fieldname: "ot_type",
		fieldtype: "Select",
		label: __("OT Type"),
		options: "Regular Overtime\nSpecial Holiday Overtime\nRegular Holiday Overtime",
	},
	{
		fieldname: "status",
		fieldtype: "Select",
		label: __("Status"),
		options: "Draft\nPending\nApproved\nRejected",
	},
]
</script>
