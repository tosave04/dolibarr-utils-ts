import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Task (projet_task).
 *
 * Based on htdocs/projet/class/task.class.php (v22.0.4)
 * API: htdocs/projet/class/api_tasks.class.php
 *
 * Extends CommonObjectLine → CommonObject.
 * API _cleanObjectDatas removes: name, lastname, firstname, civility_id,
 * fk_account, country_id, country_code, total_ht, total_tva,
 * total_localtax1, total_localtax2, total_ttc, + parent removals.
 */
export const TaskSchema = CommonObjectSchema.omit({
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	fk_account: true,
	country_id: true,
	country_code: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		/** @type int — Parent task ID (0 = root) */
		fk_task_parent: z.number().nullable(),
		/** @type string — Task label */
		label: z.string().nullable(),
		/** @type string — Task description */
		description: z.string().nullable(),
		/** @type int|string — Effective duration in seconds */
		duration_effective: numstr.nullable(),
		/** @type int|string — Planned workload in seconds */
		planned_workload: numstr.nullable(),
		/** @type int|string — Creation date (timestamp) */
		date_c: numstr.nullable(),
		/** @type int|string — Start date */
		date_start: numstr.nullable(),
		/** @type int|string — End date */
		date_end: numstr.nullable(),
		/** @type int — Validation user ID */
		fk_user_valid: z.number().nullable(),
		/** @type float|string — Progress percentage (0-100) */
		progress: numstr.nullable(),
		/** @type float|string — Budget amount */
		budget_amount: numstr.nullable(),
		/** @type int — Priority level */
		priority: z.number().nullable(),
		/** @type int — Rank/order */
		rang: z.number().nullable(),
		/** @type int — Billable flag (0=no, 1=yes) */
		billable: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Task extends z.infer<typeof TaskSchema> {}
