import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { TaskSchema } from "./Task.interfaces.js"

/**
 * Zod schema for Dolibarr Project objects (v22.0.4).
 *
 * Extends CommonObjectSchema minus fields removed by
 * `Projects::_cleanObjectDatas()` in `api_projects.class.php`.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0/htdocs/projet/class/project.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0/htdocs/projet/class/api_projects.class.php
 */
export const ProjectSchema = CommonObjectSchema.omit({
	fk_account: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	country_id: true,
	country_code: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		// ── General info ──
		/** @type string — Project label/title */
		title: z.string().nullable(),
		/** @type string — Project description */
		description: z.string().nullable(),
		/** @type int — Thirdparty ID (fk_soc) */
		socid: z.number().nullable(),
		/** @type string — Thirdparty name (populated in some contexts) */
		thirdparty_name: z.string().nullable(),
		/** @type int<0,1> — 1 = public project, 0 = private */
		public: z.number().nullable(),

		// ── User references (Project-specific) ──
		/** @type int — Creator user ID */
		user_author_id: z.number().nullable(),
		/** @type int — User who closed the project */
		fk_user_close: z.number().nullable(),

		// ── Opportunity ──
		/** @type int — Opportunity status (fk_opp_status value) */
		opp_status: numstr.nullable(),
		/** @type string — Opportunity status code */
		opp_status_code: z.string().nullable(),
		/** @type int — Opportunity status FK (llx_c_lead_status) */
		fk_opp_status: z.number().nullable(),
		/** @type float|string — Opportunity amount */
		opp_amount: numstr.nullable(),
		/** @type float|string — Opportunity probability (%) */
		opp_percent: numstr.nullable(),
		/** @type float|string — Opportunity weighted amount */
		opp_weighted_amount: numstr.nullable(),
		/** @type float|string — Budget amount */
		budget_amount: numstr.nullable(),

		// ── Usage flags ──
		/** @type int — Use opportunity tracking */
		usage_opportunity: z.number().nullable(),
		/** @type int — Use task tracking */
		usage_task: z.number().nullable(),
		/** @type int — Bill time spent on tasks */
		usage_bill_time: z.number().nullable(),
		/** @type int — Use event organization */
		usage_organize_event: z.number().nullable(),
		/** @type int — Allow unknown people to suggest conferences */
		accept_conference_suggestions: z.number().nullable(),
		/** @type int — Allow unknown people to suggest booths */
		accept_booth_suggestions: z.number().nullable(),
		/** @type float|string — Event registration price */
		price_registration: numstr.nullable(),
		/** @type float|string — Event booth price */
		price_booth: numstr.nullable(),
		/** @type int|string — Max attendees for event */
		max_attendees: numstr.nullable(),

		// ── Dates (Project-specific, PHP int timestamp or string) ──
		/** @type int|string — Project start date */
		date_start: numstr.nullable(),
		/** @type int|string — Project end date */
		date_end: numstr.nullable(),
		/** @type int|string — Project close date */
		date_close: numstr.nullable(),
		/** @type int|string — Event start date */
		date_start_event: numstr.nullable(),
		/** @type int|string — Event end date */
		date_end_event: numstr.nullable(),
		/** @type int|string — Creation date (Project-specific alias) */
		date_c: numstr.nullable(),
		/** @type int|string — Modification date (Project-specific alias) */
		date_m: numstr.nullable(),

		// ── Event organization ──
		/** @type string — Event location */
		location: z.string().nullable(),

		// ── Misc ──
		/** @type string — Email message ID */
		email_msgid: z.string().nullable(),
		/** @type string — IP address */
		ip: z.string().nullable(),
		/** @type array — Extra parameters (JSON decoded) */
		extraparams: z.record(z.string(), z.any()).nullable(),

		// ── Lines & roles ──
		/** @type Task[] — Project task lines */
		lines: z.array(TaskSchema).nullable(),
		/** @type array — User roles on project */
		roles: z.array(z.record(z.string(), z.unknown())).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Project extends z.infer<typeof ProjectSchema> {}
