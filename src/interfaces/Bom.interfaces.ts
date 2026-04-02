import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Sub-schema for BOM Line (BOMLine class, extends CommonObjectLine).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/bom/class/bom.class.php (class BOMLine)
 */
export const BomLineSchema = z
	.object({
		/** @type int — Line ID */
		id: z.number(),
		/** @type int — Parent BOM ID */
		fk_bom: z.number(),
		/** @type int — Product ID */
		fk_product: z.number(),
		/** @type int — Child BOM ID (recursive BOM) */
		fk_bom_child: z.number(),
		/** @type string — Line description */
		description: z.string(),
		/** @type float — Quantity */
		qty: numstr,
		/** @type int<0,1> — 1 if quantity is frozen */
		qty_frozen: numstr,
		/** @type int<0,1> — 1 to disable stock change */
		disable_stock_change: numstr,
		/** @type float — Efficiency (0 to 1) */
		efficiency: numstr,
		/** @type int — Measuring unit ID */
		fk_unit: z.number(),
		/** @type int — Position in list */
		position: z.number(),
		/** @type string — Import key */
		import_key: z.string(),
		/** @type int — Default workstation ID */
		fk_default_workstation: z.number(),
		/** @type float — Total cost of line */
		total_cost: numstr,
		/** @type float — Unit cost */
		unit_cost: numstr,
		/** @type array<string,mixed> — Extrafield values (options_xxx) */
		array_options: z.record(z.string(), z.unknown()),
	})
	.partial()
	.catchall(z.any())

export interface BomLine extends z.infer<typeof BomLineSchema> {}

/**
 * Schema for Dolibarr BOM (Bill of Materials) objects.
 *
 * Extends CommonObjectSchema with BOM-specific fields from
 * `htdocs/bom/class/bom.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Boms._cleanObjectDatas()` in `api_boms.class.php`
 * are omitted from CommonObjectSchema before extending.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/bom/class/bom.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/bom/class/api_boms.class.php
 */
export const BomSchema = CommonObjectSchema.omit({
	statut: true,
	canvas: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	state_id: true,
	country_id: true,
	country_code: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	fk_account: true,
	multicurrency_code: true,
	multicurrency_tx: true,
	multicurrency_total_ht: true,
	multicurrency_total_tva: true,
	multicurrency_total_ttc: true,
})
	.extend({
		/** @type string — BOM label */
		label: z.string().nullable(),
		/** @type int — BOM type (0=manufacturing, 1=disassemble) */
		bomtype: z.number().nullable(),
		/** @type string — BOM description */
		description: z.string().nullable(),
		/** @type float — Quantity to produce */
		qty: numstr.nullable(),
		/** @type float — Total duration in seconds */
		duration: numstr.nullable(),
		/** @type float — Efficiency (0 to 1) */
		efficiency: numstr.nullable(),
		/** @type int — Product to produce ID */
		fk_product: z.number().nullable(),
		/** @type int — Default warehouse ID */
		fk_warehouse: z.number().nullable(),
		/** @type int|string — Validation date timestamp */
		date_valid: numstr.nullable(),
		/** @type BomLine[] — BOM lines */
		lines: z.array(BomLineSchema),
		/** @type float — Total cost */
		total_cost: numstr.nullable(),
		/** @type float — Unit cost */
		unit_cost: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Bom extends z.infer<typeof BomSchema> {}
