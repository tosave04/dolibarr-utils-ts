import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Partnership object (v22.0.4).
 *
 * Extends CommonObjectSchema minus `canvas` (removed by API override `_cleanObjectDatas`).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/partnership/class/partnership.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/partnership/class/api_partnerships.class.php
 */
export const PartnershipSchema = CommonObjectSchema.omit({ canvas: true })
	.extend({
		// ── Partnership type ──
		/** @type int — Partnership type ID (FK c_partnership_type) */
		fk_type: z.number().nullable(),
		/** @type string — Partnership type code (from JOIN on c_partnership_type) */
		type_code: z.string().nullable(),
		/** @type string — Partnership type label (from JOIN on c_partnership_type) */
		type_label: z.string().nullable(),

		// ── Relations ──
		/** @type int — Third party ID (fk_soc, mutually exclusive with fk_member) */
		fk_soc: z.number().nullable(),
		/** @type int — Member ID (fk_member, mutually exclusive with fk_soc) */
		fk_member: z.number().nullable(),

		// ── Dates ──
		/** @type int|string — Partnership start date (PHP timestamp via jdate) */
		date_partnership_start: numstr.nullable(),
		/** @type int|string — Partnership end date (PHP timestamp via jdate) */
		date_partnership_end: numstr.nullable(),

		// ── URL / Backlink check ──
		/** @type string — URL to check for backlinks */
		url_to_check: z.string().nullable(),
		/** @type int — Count of last URL check errors */
		count_last_url_check_error: numstr.nullable(),
		/** @type int|string — Last backlink check datetime (PHP timestamp via jdate) */
		last_check_backlink: numstr.nullable(),

		// ── Decline / Cancel ──
		/** @type string — Reason for decline or cancel */
		reason_decline_or_cancel: z.string().nullable(),

		// ── Applicant ──
		/** @type string — IP address of applicant */
		ip: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Partnership extends z.infer<typeof PartnershipSchema> {}
