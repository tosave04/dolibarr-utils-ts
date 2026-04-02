import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for an intervention line (`FichinterLigne` / `fichinterdet`).
 *
 * Properties from `FichinterLigne` class in
 * `htdocs/fichinter/class/fichinter.class.php` (Dolibarr v22.0.4).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fichinter/class/fichinter.class.php
 */
export const InterventionLineSchema = z
	.object({
		/** @type int — Line ID (rowid) */
		id: z.number().nullable(),
		/** @type int — Parent intervention ID */
		fk_fichinter: z.number().nullable(),
		/** @type string — Line description */
		desc: z.string().nullable(),
		/** @type int — Intervention date (timestamp) */
		date: numstr.nullable(),
		/** @type int — Intervention date (deprecated, use date) */
		datei: numstr.nullable(),
		/** @type int — Duration in seconds */
		duration: z.number().nullable(),
		/** @type int — Display order */
		rang: z.number().nullable(),
		/** @type float — VAT rate */
		tva_tx: numstr.nullable(),
		/** @type float — Unit price before taxes */
		subprice: numstr.nullable(),
		/** @type int — Product type (always 1 = service for intervention lines) */
		product_type: z.number().nullable(),
		/** @type float — Quantity (duration / 3600, computed) */
		qty: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface InterventionLine extends z.infer<typeof InterventionLineSchema> {}

/**
 * Zod schema for an intervention (`Fichinter`).
 *
 * Extends `CommonObjectSchema` with omissions for fields not applicable
 * to interventions (no person fields, no financial totals, no multicurrency,
 * geographic fields removed by _cleanObjectDatas).
 *
 * `_cleanObjectDatas` in `api_interventions.class.php`:
 * - Calls `parent::_cleanObjectDatas()` (removes model_pdf, fk_bank, origin, project, author, etc.)
 * - Additionally removes: `labelStatus`, `labelStatusShort` (already in base)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fichinter/class/fichinter.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fichinter/class/api_interventions.class.php
 */
export const InterventionSchema = CommonObjectSchema.omit({
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	contact_id: true,
	country_id: true,
	country_code: true,
	state_id: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	multicurrency_code: true,
	multicurrency_tx: true,
	multicurrency_total_ht: true,
	multicurrency_total_tva: true,
	multicurrency_total_ttc: true,
	totalpaid: true,
})
	.extend({
		// ── Thirdparty ──
		/** @type int — Thirdparty ID (fk_soc) */
		socid: z.number().nullable(),

		// ── Dates ──
		/** @type int — Creation date (timestamp) */
		datec: numstr.nullable(),
		/** @type int — Validation date (timestamp) */
		datev: numstr.nullable(),
		/** @type int — First line date (computed from lines) */
		dateo: numstr.nullable(),
		/** @type int — Last line date (computed from lines) */
		datee: numstr.nullable(),
		/** @type int — Close date (timestamp) */
		datet: numstr.nullable(),
		/** @type int — Last modification date (tms) */
		datem: numstr.nullable(),

		// ── Duration ──
		/** @type int — Total duration in seconds (sum of line durations) */
		duration: z.number().nullable(),

		// ── Signed status ──
		/** @type int — Signed status (0=NoSignature, 1=SignedBySender, 2=SignedByReceiver, 9=SignedByAll) */
		signed_status: z.number().nullable(),

		// ── Description ──
		/** @type string — Intervention description (html) */
		description: z.string().nullable(),

		// ── Relations ──
		/** @type int — Contract ID */
		fk_contrat: z.number().nullable(),
		/** @type string — Customer reference */
		ref_client: z.string().nullable(),

		// ── Extra ──
		/** @type string — Extra parameters (JSON serialized) */
		extraparams: z.string().nullable(),

		// ── Delivery ──
		/** @type int|string — Delivery date */
		date_delivery: numstr.nullable(),

		// ── User ──
		/** @type int — Author user ID (fk_user_author) */
		user_author_id: z.number().nullable(),

		// ── Lines ──
		/** @type FichinterLigne[] — Intervention detail lines */
		lines: z.array(InterventionLineSchema).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Intervention extends z.infer<typeof InterventionSchema> {}
