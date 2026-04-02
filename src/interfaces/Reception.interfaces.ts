import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a reception (`Reception`).
 *
 * Extends `CommonObjectSchema` — the API `_cleanObjectDatas` in
 * `api_receptions.class.php` calls parent then unsets: `thirdparty`,
 * `note`, `address`, `barcode_type`, `barcode_type_code`,
 * `barcode_type_label`, `barcode_type_coder` (none in CommonObjectSchema).
 *
 * Properties sourced from:
 * - `htdocs/reception/class/reception.class.php` (Dolibarr v22.0.4)
 * - `htdocs/reception/class/api_receptions.class.php` (`get` + `_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/reception/class/reception.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/reception/class/api_receptions.class.php
 */
export const ReceptionSchema = CommonObjectSchema.extend({
	// ── Reception info ──
	/** @type int|string — Thirdparty ID (fk_soc) */
	socid: numstr.nullable(),
	/** @type string — Supplier reference */
	ref_supplier: z.string().nullable(),
	/** @type int — Warehouse ID */
	entrepot_id: z.number().nullable(),
	/** @type string — Tracking number */
	tracking_number: z.string().nullable(),
	/** @type string — Tracking URL (may contain HTML <a>) */
	tracking_url: z.string().nullable(),
	/** @type int<0,1> — 1 if billed */
	billed: numstr.nullable(),
	/** @type int — Shipping method ID (from fk_shipping_method) */
	shipping_method_id: numstr.nullable(),

	// ── Dates ──
	/** @type int|string — Effective delivery date (deprecated, use date_reception) */
	date: numstr.nullable(),
	/** @type int|string — Effective delivery date */
	date_reception: numstr.nullable(),
	/** @type int|string — Planned delivery date */
	date_delivery: numstr.nullable(),
	/** @type int|string — Validation date */
	date_valid: numstr.nullable(),

	// ── User ──
	/** @type int — Author user ID (fk_user_author) */
	user_author_id: z.number().nullable(),

	// ── Measurements ──
	/** @type float|string — Weight (DB value) */
	weight: numstr.nullable(),
	/** @type float|string — True weight (display value) */
	trueWeight: numstr.nullable(),
	/** @type int — Weight units */
	weight_units: z.number().nullable(),
	/** @type float|string — True width */
	trueWidth: numstr.nullable(),
	/** @type int — Width units (= size_units) */
	width_units: z.number().nullable(),
	/** @type float|string — True height */
	trueHeight: numstr.nullable(),
	/** @type int — Height units (= size_units) */
	height_units: z.number().nullable(),
	/** @type float|string — True depth */
	trueDepth: numstr.nullable(),
	/** @type int — Depth units (= size_units) */
	depth_units: z.number().nullable(),
	/** @type string — Denormalized size string (DepthxWidthxHeight) */
	trueSize: z.string().nullable(),
	/** @type int — Size units */
	size_units: z.number().nullable(),

	// ── Incoterms (CommonIncoterm trait) ──
	/** @type int — Incoterm ID */
	fk_incoterms: z.number().nullable(),
	/** @type string — Incoterm location */
	location_incoterms: z.string().nullable(),
	/** @type string — Incoterm label */
	label_incoterms: z.string().nullable(),

	// ── Lines ──
	/** @type ReceptionLineBatch[] — Reception lines */
	lines: z.array(z.record(z.string(), z.unknown())).nullable(),

	// ── Linked objects ──
	/** @type Record<string, Record<string, number|string>> */
	linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
})
	.partial()
	.catchall(z.any())

export interface Reception extends z.infer<typeof ReceptionSchema> {}
