import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Workstation object.
 *
 * Based on htdocs/workstation/class/workstation.class.php
 * and htdocs/workstation/class/api_workstations.class.php — _cleanObjectDatas()
 *
 * Workstation API has heavy cleanup: removes most CommonObject fields.
 * Standalone schema since very few CommonObjectSchema fields survive.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/workstation/class/workstation.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/workstation/class/api_workstations.class.php
 */
export const WorkstationSchema = z
	.object({
		// ── Identifiers ──
		/** @type int|string — Row ID */
		id: numstr.nullable(),
		/** @type int — Entity ID */
		entity: z.number().nullable(),
		/** @type string — Reference */
		ref: z.string().nullable(),
		/** @type string — External reference */
		ref_ext: z.string().nullable(),
		/** @type string — Import key */
		import_key: z.string().nullable(),

		// ── Workstation info ──
		/** @type string — Workstation label */
		label: z.string().nullable(),
		/** @type int|string — Status (0=draft, 1=active) */
		status: numstr.nullable(),
		/** @type string — Workstation type */
		type: z.string().nullable(),
		/** @type string — Description */
		description: z.string().nullable(),
		/** @type int — Number of operators required */
		nb_operators_required: z.number().nullable(),
		/** @type float|string — Estimated operator hourly cost */
		thm_operator_estimated: numstr.nullable(),
		/** @type float|string — Estimated machine hourly cost */
		thm_machine_estimated: numstr.nullable(),

		// ── Notes ──
		/** @type string — Public note */
		note_public: z.string().nullable(),
		/** @type string — Private note */
		note_private: z.string().nullable(),

		// ── Dates ──
		/** @type int|string — Creation date (timestamp) */
		date_creation: numstr.nullable(),
		/** @type int|string — Modification date (timestamp) */
		date_modification: numstr.nullable(),

		// ── User references ──
		/** @type int — Creator user ID */
		fk_user_creat: z.number().nullable(),
		/** @type int — Last modifier user ID */
		fk_user_modif: z.number().nullable(),

		// ── Extra fields ──
		/** @type Record<string,unknown> — Extra fields (array_options) */
		array_options: z.record(z.string(), z.unknown()).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Workstation extends z.infer<typeof WorkstationSchema> {}
