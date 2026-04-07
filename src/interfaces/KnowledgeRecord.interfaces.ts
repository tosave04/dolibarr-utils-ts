import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr KnowledgeRecord object (v22.0.4).
 *
 * Extends CommonObjectSchema with KnowledgeRecord-specific fields.
 * API `_cleanObjectDatas` override removes: `rowid` (not in CommonObject), `canvas`.
 * The large commented-out block in the API class is NOT active — all CommonObject fields remain.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/knowledgemanagement/class/knowledgerecord.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/knowledgemanagement/class/api_knowledgemanagement.class.php
 */
export const KnowledgeRecordSchema = CommonObjectSchema.omit({ canvas: true })
	.extend({
		// ── Content ──
		/** @type text — Question asked */
		question: z.string().nullable(),
		/** @type html — Answer/solution to the question */
		answer: z.string().nullable(),
		/** @type varchar(6) — Language code (e.g. 'fr_FR') */
		lang: z.string().nullable(),

		// ── Relations ──
		/** @type int — Ticket category ID (fk to c_ticket_category) */
		fk_c_ticket_category: numstr.nullable(),
		/** @type int — Validation user ID */
		fk_user_valid: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface KnowledgeRecord extends z.infer<typeof KnowledgeRecordSchema> {}
