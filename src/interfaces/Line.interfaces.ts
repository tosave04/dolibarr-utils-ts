import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr generic line object (v22.0.4).
 *
 * `CommonObjectLine` extends `CommonObject` in PHP, so this schema
 * extends `CommonObjectSchema` and adds line-specific properties.
 *
 * When returned via API, lines go through the same `_cleanObjectDatas()`
 * as parent objects, PLUS additionally: `lines` and `note` are unset on each line.
 *
 * This is a GENERIC line schema used by Invoice, Order, Proposal, Contract,
 * SupplierInvoice, SupplierOrder, SupplierProposal line arrays.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/core/class/commonobjectline.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/api/class/api.class.php (_cleanObjectDatas lines block)
 */
export const LineSchema = CommonObjectSchema.extend({
	// ── Line identifiers ──
	/** @type int — Row ID (deprecated alias for id) */
	rowid: z.number().nullable(),

	// ── Foreign keys ──
	/** @type int — Proposal ID (PropalLigne) */
	fk_propal: z.number().nullable(),
	/** @type int — Parent line ID */
	fk_parent_line: z.number().nullable(),
	/** @type int — Product ID */
	fk_product: z.number().nullable(),
	/** @type int — Product type from product table */
	fk_product_type: z.number().nullable(),
	/** @type int — Discount exception ID */
	fk_remise_except: z.number().nullable(),
	/** @type int — Supplier price ID */
	fk_fournprice: z.number().nullable(),
	/** @type int — Measurement unit ID (llx_c_units) */
	fk_unit: z.number().nullable(),
	/** @type int — Multicurrency ID */
	fk_multicurrency: z.number().nullable(),

	// ── Line description ──
	/** @type string — Line description */
	desc: z.string().nullable(),
	/** @type string — Line description (deprecated, use desc) */
	description: z.string().nullable(),
	/** @type string — Line label */
	label: z.string().nullable(),
	/** @type string — Line label (deprecated alias) */
	libelle: z.string().nullable(),

	// ── Product info ──
	/** @type int — Product type (0=product, 1=service) */
	product_type: z.number().nullable(),
	/** @type string — Product reference */
	product_ref: z.string().nullable(),
	/** @type string — Product label */
	product_label: z.string().nullable(),
	/** @type string — Product description */
	product_desc: z.string().nullable(),
	/** @type string — Product barcode */
	product_barcode: z.string().nullable(),
	/** @type int — Product batch management (0=no, 1=yes, 2=SN) */
	product_tobatch: z.number().nullable(),
	/** @type Product — Full product object after fetch_product() */
	product: z.record(z.string(), z.unknown()).nullable(),

	// ── Quantities & pricing ──
	/** @type float — Quantity */
	qty: numstr.nullable(),
	/** @type float — Unit price excl. tax */
	subprice: numstr.nullable(),
	/** @type float — Unit price (deprecated alias) */
	price: numstr.nullable(),
	/** @type float — Fixed discount amount */
	remise: numstr.nullable(),
	/** @type float — Discount percentage */
	remise_percent: numstr.nullable(),
	/** @type float — Buying price excl. tax (margin) */
	pa_ht: numstr.nullable(),
	/** @type float — Margin rate */
	marge_tx: numstr.nullable(),
	/** @type float — Markup rate */
	marque_tx: numstr.nullable(),

	// ── Tax rates ──
	/** @type float — VAT rate */
	tva_tx: numstr.nullable(),
	/** @type string — VAT source code */
	vat_src_code: z.string().nullable(),
	/** @type float — Local tax 1 rate */
	localtax1_tx: numstr.nullable(),
	/** @type float — Local tax 2 rate */
	localtax2_tx: numstr.nullable(),
	/** @type string — Local tax 1 type */
	localtax1_type: z.string().nullable(),
	/** @type string — Local tax 2 type */
	localtax2_type: z.string().nullable(),

	// ── Multicurrency (line-specific) ──
	/** @type float — Multicurrency unit price */
	multicurrency_subprice: numstr.nullable(),

	// ── Line metadata ──
	/** @type int — Line position/rank */
	rang: z.number().nullable(),
	/** @type int — Special code (predefined line, discount, etc.) */
	special_code: z.number().nullable(),
	/** @type int — Info bits (NPR VAT bit 0, discount link bit 1) */
	info_bits: z.number().nullable(),
	/** @type string — Duration */
	duree: numstr.nullable(),

	// ── Dates (service start/end, timeline) ──
	/** @type int|string — Service start date */
	date_start: numstr.nullable(),
	/** @type int|string — Service end date */
	date_end: numstr.nullable(),
	/** @type int|string — Planned start date */
	date_debut_prevue: numstr.nullable(),
	/** @type int|string — Real start date */
	date_debut_reel: numstr.nullable(),
	/** @type int|string — Planned end date */
	date_fin_prevue: numstr.nullable(),
	/** @type int|string — Real end date */
	date_fin_reel: numstr.nullable(),

	// ── Measurements ──
	/** @type float — Weight */
	weight: numstr.nullable(),
	/** @type int — Weight unit */
	weight_units: numstr.nullable(),
	/** @type float — Width */
	width: numstr.nullable(),
	/** @type int — Width unit */
	width_units: numstr.nullable(),
	/** @type float — Height */
	height: numstr.nullable(),
	/** @type int — Height unit */
	height_units: numstr.nullable(),
	/** @type float — Length */
	length: numstr.nullable(),
	/** @type int — Length unit */
	length_units: numstr.nullable(),
	/** @type float — Surface */
	surface: numstr.nullable(),
	/** @type int — Surface unit */
	surface_units: numstr.nullable(),
	/** @type float — Volume */
	volume: numstr.nullable(),
	/** @type int — Volume unit */
	volume_units: numstr.nullable(),

	// ── Multilingual ──
	/** @type array<string,array<string,string>> — Multilingual data */
	multilangs: z.record(z.string(), z.record(z.string(), z.string())).nullable(),
})
	.partial()
	.catchall(z.any())

export interface Line extends z.infer<typeof LineSchema> {}
