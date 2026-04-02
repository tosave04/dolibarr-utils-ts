import { z } from "zod/v4"
import { CommonObjectSchema } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Warehouse (Entrepot) object.
 *
 * Based on htdocs/product/stock/class/entrepot.class.php — Entrepot::fetch()
 * and htdocs/product/stock/class/api_warehouses.class.php — _cleanObjectDatas()
 *
 * Warehouse API only delegates to parent cleanup — no additional field removal.
 */
export const WarehouseSchema = CommonObjectSchema.extend({
	// ── Warehouse info ──
	/** @type string — Warehouse label (deprecated, use label) */
	libelle: z.string().nullable(),
	/** @type string — Warehouse label */
	label: z.string().nullable(),
	/** @type string — Description */
	description: z.string().nullable(),
	/** @type string — Location (lieu) */
	lieu: z.string().nullable(),

	// ── Address ──
	/** @type string — Address */
	address: z.string().nullable(),
	/** @type string — Zip/postal code */
	zip: z.string().nullable(),
	/** @type string — Town/city */
	town: z.string().nullable(),
	/** @type int — Region ID */
	region_id: z.number().nullable(),

	// ── Contact info ──
	/** @type string — Phone number */
	phone: z.string().nullable(),
	/** @type string — Fax number */
	fax: z.string().nullable(),

	// ── Links ──
	/** @type int — Parent warehouse ID */
	fk_parent: z.number().nullable(),
})
	.partial()
	.catchall(z.any())

export interface Warehouse extends z.infer<typeof WarehouseSchema> {}
