import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { ShipmentLineSchema } from "./ShipmentLine.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a shipment (`Expedition`).
 *
 * Extends `CommonObjectSchema` — the API `_cleanObjectDatas` in
 * `api_shipments.class.php` calls parent then unsets:
 * - `canvas` (→ omitted from CommonObjectSchema)
 * - `thirdparty`, `note`, `address`, `barcode_type*` (not in CommonObjectSchema)
 *
 * Properties sourced from:
 * - `htdocs/expedition/class/expedition.class.php` (Dolibarr v22.0.4)
 * - `htdocs/expedition/class/api_shipments.class.php`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expedition/class/expedition.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expedition/class/api_shipments.class.php
 */
export const ShipmentSchema = CommonObjectSchema.omit({ canvas: true })
	.extend({
		// ── Shipment info ──
		/** @type int — Thirdparty ID (fk_soc) */
		socid: z.number().nullable(),
		/** @type string — Customer reference */
		ref_customer: z.string().nullable(),
		/** @type string — Deprecated, use ref_customer */
		ref_client: z.string().nullable(),
		/** @type int — Default warehouse ID */
		entrepot_id: z.number().nullable(),
		/** @type string — Tracking number */
		tracking_number: z.string().nullable(),
		/** @type string — Tracking URL */
		tracking_url: z.string().nullable(),
		/** @type int<0,1> — 1 if billed */
		billed: numstr.nullable(),
		/** @type int — Shipping method ID (fk_shipping_method) */
		shipping_method_id: z.number().nullable(),
		/** @type string — Shipping method label (from c_shipment_mode join) */
		shipping_method: z.string().nullable(),
		/** @type int — Signed status */
		signed_status: z.number().nullable(),

		// ── Measurements ──
		/** @type float|string — True weight (display value) */
		trueWeight: numstr.nullable(),
		/** @type int — Weight units */
		weight_units: z.number().nullable(),
		/** @type float|string — True width */
		trueWidth: numstr.nullable(),
		/** @type int — Width units (= size_units in DB) */
		width_units: z.number().nullable(),
		/** @type float|string — True height */
		trueHeight: numstr.nullable(),
		/** @type int — Height units (= size_units in DB) */
		height_units: z.number().nullable(),
		/** @type float|string — True depth */
		trueDepth: numstr.nullable(),
		/** @type int — Depth units (= size_units in DB) */
		depth_units: z.number().nullable(),
		/** @type string — Denormalized size string (DepthxWidthxHeight) */
		trueSize: z.string().nullable(),
		/** @type int|string — Size units */
		size_units: numstr.nullable(),

		// ── Dates ──
		/** @type int|string — Planned delivery date */
		date_delivery: numstr.nullable(),
		/** @type int|string — Deprecated, use date_shipping */
		date: numstr.nullable(),
		/** @type int|string — Deprecated, use date_shipping */
		date_expedition: numstr.nullable(),
		/** @type int|string — Effective shipping date */
		date_shipping: numstr.nullable(),
		/** @type int|string — Validation date */
		date_valid: numstr.nullable(),

		// ── User ──
		/** @type int — Author user ID (from fk_user_author) */
		user_author_id: z.number().nullable(),
		/** @type int — Author user FK (raw DB column) */
		fk_user_author: z.number().nullable(),

		// ── Incoterms (CommonIncoterm trait) ──
		/** @type int — Incoterm ID */
		fk_incoterms: z.number().nullable(),
		/** @type string — Incoterm location */
		location_incoterms: z.string().nullable(),
		/** @type string — Incoterm label (from c_incoterms join) */
		label_incoterms: z.string().nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency ID */
		fk_multicurrency: z.number().nullable(),

		// ── Lines ──
		/** @type ExpeditionLigne[] — Shipment lines */
		lines: z.array(ShipmentLineSchema).nullable(),

		// ── Linked objects ──
		/** @type Record<string, Record<string, number|string>> */
		linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Shipment extends z.infer<typeof ShipmentSchema> {}
