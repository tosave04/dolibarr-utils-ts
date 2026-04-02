import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for a shipment line (`ExpeditionLigne`).
 *
 * Standalone schema (NOT extending CommonObjectSchema) — shipment lines
 * are sub-objects in `Shipment.lines[]` and the API cleanup removes
 * most CommonObject properties from them.
 *
 * The module `_cleanObjectDatas` additionally removes from lines:
 * `canvas`, `tva_tx`, `vat_src_code`, `total_ht`, `total_ttc`,
 * `total_tva`, `total_localtax1`, `total_localtax2`, `remise_percent`
 *
 * Properties sourced from `Expedition::fetch_lines()` (Dolibarr v22.0.4).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expedition/class/expedition.class.php
 */
export const ShipmentLineSchema = z
	.object({
		// ── Identifiers ──
		/** @type int — Line ID */
		id: numstr.nullable(),
		/** @type int — Deprecated, use id */
		line_id: numstr.nullable(),
		/** @type int — Deprecated, use id */
		rowid: numstr.nullable(),

		// ── Origin references ──
		/** @type string — Origin type (e.g. 'orderline') */
		fk_origin: z.string().nullable(),
		/** @type int — Source element ID */
		fk_element: z.number().nullable(),
		/** @type int — Alias for fk_element */
		origin_id: z.number().nullable(),
		/** @type int — Source element detail ID */
		fk_elementdet: z.number().nullable(),
		/** @type int — Alias for fk_elementdet */
		origin_line_id: z.number().nullable(),
		/** @type string — Element type */
		element_type: z.string().nullable(),
		/** @type int — Parent shipment ID */
		fk_expedition: z.number().nullable(),

		// ── Warehouse & quantities ──
		/** @type int — Warehouse ID */
		entrepot_id: z.number().nullable(),
		/** @type float|string — Quantity (= qty_shipped) */
		qty: numstr.nullable(),
		/** @type float|string — Quantity shipped */
		qty_shipped: numstr.nullable(),
		/** @type float|string — Quantity asked (from order) */
		qty_asked: numstr.nullable(),
		/** @type int<0,1> — 1 if product is stockable */
		stockable_product: numstr.nullable(),

		// ── Product info ──
		/** @type int — Product ID */
		fk_product: z.number().nullable(),
		/** @type int — Product type ID */
		fk_product_type: numstr.nullable(),
		/** @type int — Product type (0=product, 1=service) */
		product_type: numstr.nullable(),
		/** @type string — Product reference (deprecated, use product_ref) */
		ref: z.string().nullable(),
		/** @type string — Product reference */
		product_ref: z.string().nullable(),
		/** @type string — Product label */
		product_label: z.string().nullable(),
		/** @type string — Deprecated, use product_label */
		libelle: z.string().nullable(),
		/** @type string — Product barcode */
		product_barcode: z.string().nullable(),
		/** @type int<0,1> — Product for sale */
		product_tosell: numstr.nullable(),
		/** @type int<0,1> — Product for purchase */
		product_tobuy: numstr.nullable(),
		/** @type int<0,1> — Product managed by batch/lot */
		product_tobatch: numstr.nullable(),
		/** @type int — Supplier price ID */
		fk_fournprice: z.number().nullable(),

		// ── Line description ──
		/** @type string — Custom line label */
		label: z.string().nullable(),
		/** @type string — Full description */
		description: z.string().nullable(),
		/** @type string — Alias for description */
		desc: z.string().nullable(),
		/** @type int — Sort order */
		rang: z.number().nullable(),

		// ── Measurements ──
		/** @type float|string — Weight */
		weight: numstr.nullable(),
		/** @type int — Weight units */
		weight_units: z.number().nullable(),
		/** @type float|string — Length */
		length: numstr.nullable(),
		/** @type int — Length units */
		length_units: z.number().nullable(),
		/** @type float|string — Width */
		width: numstr.nullable(),
		/** @type int — Width units */
		width_units: z.number().nullable(),
		/** @type float|string — Height */
		height: numstr.nullable(),
		/** @type int — Height units */
		height_units: z.number().nullable(),
		/** @type float|string — Surface */
		surface: numstr.nullable(),
		/** @type int — Surface units */
		surface_units: z.number().nullable(),
		/** @type float|string — Volume */
		volume: numstr.nullable(),
		/** @type int — Volume units */
		volume_units: z.number().nullable(),
		/** @type int — Unit ID (fk_unit) */
		fk_unit: z.number().nullable(),

		// ── Pricing ──
		/** @type float|string — Buy price HT */
		pa_ht: numstr.nullable(),
		/** @type float|string — Unit price */
		price: numstr.nullable(),
		/** @type float|string — Sub-price */
		subprice: numstr.nullable(),
		/** @type float|string — Local tax 1 rate */
		localtax1_tx: numstr.nullable(),
		/** @type float|string — Local tax 2 rate */
		localtax2_tx: numstr.nullable(),
		/** @type int — Info bits (line type flags) */
		info_bits: z.number().nullable(),
		/** @type int — Special code */
		special_code: z.number().nullable(),
		/** @type int — Discount exception ID */
		fk_remise_except: z.number().nullable(),

		// ── Dates ──
		/** @type int|string — Service start date */
		date_start: numstr.nullable(),
		/** @type int|string — Service end date */
		date_end: numstr.nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency ID */
		fk_multicurrency: z.number().nullable(),
		/** @type string — Currency code */
		multicurrency_code: z.string().nullable(),
		/** @type float|string — Multicurrency sub-price */
		multicurrency_subprice: numstr.nullable(),
		/** @type float|string — Multicurrency total HT */
		multicurrency_total_ht: numstr.nullable(),
		/** @type float|string — Multicurrency total VAT */
		multicurrency_total_tva: numstr.nullable(),
		/** @type float|string — Multicurrency total TTC */
		multicurrency_total_ttc: numstr.nullable(),

		// ── Batch & warehouse details ──
		/** @type array — Batch detail lines (ExpeditionLineBatch[]) */
		detail_batch: z.array(z.record(z.string(), z.unknown())).nullable(),
		/** @type array — Warehouse detail lines */
		details_entrepot: z.array(z.record(z.string(), z.unknown())).nullable(),

		// ── Extra fields ──
		/** @type object|string — Extra parameters (JSON decoded) */
		extraparams: z.union([z.record(z.string(), z.unknown()), z.string()]).nullable(),
		/** @type array<string,mixed> — Extrafield values (options_xxx) */
		array_options: z.record(z.string(), z.unknown()).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ShipmentLine extends z.infer<typeof ShipmentLineSchema> {}
