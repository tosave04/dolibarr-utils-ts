import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Manufacturing Order objects (Mo class).
 *
 * Extends CommonObjectSchema with MO-specific fields from
 * `htdocs/mrp/class/mo.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Mos._cleanObjectDatas()` in `api_mos.class.php`:
 * parent cleanup + unset canvas, name, lastname, firstname, civility_id,
 * statut, state, state_id, state_code, region, region_code, country,
 * country_id, country_code, barcode_type*, total_ht/tva/localtax1/localtax2/ttc,
 * fk_account, comments, note, mode_reglement_id, cond_reglement_id,
 * cond_reglement, shipping_method_id, fk_incoterms, label_incoterms,
 * location_incoterms.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/mrp/class/mo.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/mrp/class/api_mos.class.php
 */
export const MoSchema = CommonObjectSchema
	.omit({
		canvas: true,
		name: true,
		lastname: true,
		firstname: true,
		civility_id: true,
		statut: true,
		state_id: true,
		country_id: true,
		country_code: true,
		total_ht: true,
		total_tva: true,
		total_localtax1: true,
		total_localtax2: true,
		total_ttc: true,
		fk_account: true,
	})
	.extend({
		// ── MO info ──
		/** @type int — MO type (0=Manufacturing, 1=Disassemble) */
		mrptype: z.number().nullable(),
		/** @type string — MO label */
		label: z.string().nullable(),
		/** @type float — Quantity to produce */
		qty: numstr.nullable(),
		/** @type int — BOM ID */
		fk_bom: z.number().nullable(),
		/** @type int — Product to produce ID */
		fk_product: z.number().nullable(),
		/** @type int — Warehouse for production ID */
		fk_warehouse: z.number().nullable(),

		// ── Third-party ──
		/** @type int — Thirdparty ID (fk_soc) */
		fk_soc: z.number().nullable(),
		/** @type int — Thirdparty ID alias (set from fk_soc in fetch()) */
		socid: z.number().nullable(),

		// ── Dates ──
		/** @type int|string — Planned start date */
		date_start_planned: numstr.nullable(),
		/** @type int|string — Planned end date */
		date_end_planned: numstr.nullable(),
		/** @type int|string — Validation date */
		date_valid: numstr.nullable(),

		// ── User references ──
		/** @type int — Validator user ID */
		fk_user_valid: z.number().nullable(),

		// ── Parent/child ──
		/** @type int — Parent MO line ID (fk_mrp_production) */
		fk_parent_line: z.number().nullable(),

		// ── Lines ──
		/** @type MoLine[] — Array of production lines */
		lines: z.array(z.record(z.string(), z.unknown())),
	})
	.partial()
	.catchall(z.any())

export interface Mo extends z.infer<typeof MoSchema> {}
