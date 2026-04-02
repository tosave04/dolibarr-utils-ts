import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Product/Service objects.
 *
 * Extends CommonObjectSchema with Product-specific fields from
 * `htdocs/product/class/product.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Products._cleanObjectDatas()` in `api_products.class.php`
 * are omitted from CommonObjectSchema before extending.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/product/class/product.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/product/class/api_products.class.php
 */
export const ProductSchema = CommonObjectSchema.omit({
	// Removed by Products._cleanObjectDatas()
	statut: true,
	name: true,
	firstname: true,
	lastname: true,
	civility_id: true,
	contact_id: true,
	origin_id: true,
	fk_project: true,
	fk_account: true,
})
	.extend({
		// ── General info ──
		/** @type string — Product label */
		label: z.string().nullable(),
		/** @type string — Product description */
		description: z.string().nullable(),
		/** @type string — Other field (PRODUCT_USE_OTHER_FIELD_IN_TRANSLATION) */
		other: z.string().nullable(),
		/** @type int — 0=Product, 1=Service (fk_product_type) */
		type: z.number().nullable(),
		/** @type string — Product URL */
		url: z.string().nullable(),
		/** @type string — Customs code */
		customcode: z.string().nullable(),
		/** @type string|int — Main barcode value, -1 or 'auto' for auto code */
		barcode: z.union([z.string(), z.number()]).nullable(),
		/** @type int — Main barcode type ID (fk_barcode_type) */
		barcode_type: z.number().nullable(),
		/** @type string — Main barcode type code */
		barcode_type_code: z.string().nullable(),
		/** @type string — Service duration (e.g. "5d", "2m") */
		duration: z.string().nullable(),
		/** @type int — Service duration value */
		duration_value: z.number().nullable(),
		/** @type string — Service duration unit (i/h/d/w/m/y) */
		duration_unit: z.string().nullable(),

		// ── Pricing ──
		/** @type float — Selling price excl. tax */
		price: numstr.nullable(),
		/** @type string — Formatted selling price (used by TakePOS) */
		price_formated: z.string().nullable(),
		/** @type float — Selling price incl. tax */
		price_ttc: numstr.nullable(),
		/** @type string — Formatted selling price incl. tax (used by TakePOS) */
		price_ttc_formated: z.string().nullable(),
		/** @type float — Minimum selling price excl. tax */
		price_min: numstr.nullable(),
		/** @type float — Minimum selling price incl. tax */
		price_min_ttc: numstr.nullable(),
		/** @type string — Price base type ('TTC' or 'HT') */
		price_base_type: z.string().nullable(),
		/** @type string — Price label */
		price_label: z.string().nullable(),
		/** @type int — Price auto-generated flag (0 or 1) */
		price_autogen: z.number().nullable(),
		/** @type int — FK to price expression */
		fk_price_expression: z.number().nullable(),
		/** @type float — Cost price */
		cost_price: numstr.nullable(),
		/** @type float — Average weighted price (PMP) */
		pmp: numstr.nullable(),

		// ── Multi-prices (keyed by price level 1..n) ──
		/** @type Record<string, float|null> — Prices per segment */
		multiprices: z.record(z.string(), numstr.nullable()),
		/** @type Record<string, float|null> — Prices incl. tax per segment */
		multiprices_ttc: z.record(z.string(), numstr.nullable()),
		/** @type Record<string, string|null> — Price base type per segment */
		multiprices_base_type: z.record(z.string(), z.string().nullable()),
		/** @type Record<string, string|null> — Default VAT code per segment */
		multiprices_default_vat_code: z.record(z.string(), z.string().nullable()),
		/** @type Record<string, float|null> — Minimum prices per segment */
		multiprices_min: z.record(z.string(), numstr.nullable()),
		/** @type Record<string, float|null> — Minimum prices incl. tax per segment */
		multiprices_min_ttc: z.record(z.string(), numstr.nullable()),
		/** @type Record<string, float|null> — VAT rates per segment */
		multiprices_tva_tx: z.record(z.string(), numstr.nullable()),

		// ── Price per quantity ──
		/** @type Record<string, unknown> — Prices by quantity activation */
		prices_by_qty: z.record(z.string(), z.unknown()),
		/** @type Record<string, unknown> — Prices by quantity detail list */
		prices_by_qty_list: z.record(z.string(), z.unknown()),

		// ── Multilingual ──
		/** @type Record<lang, Record<field, string>> — Multilingual labels/descriptions */
		multilangs: z.record(z.string(), z.record(z.string(), z.string())),

		// ── Tax ──
		/** @type string — Default VAT code */
		default_vat_code: z.string().nullable(),
		/** @type float — Default VAT rate */
		tva_tx: numstr.nullable(),
		/** @type float — Default discount percent */
		remise_percent: numstr.nullable(),
		/** @type float — Local tax 1 rate */
		localtax1_tx: numstr.nullable(),
		/** @type float — Local tax 2 rate */
		localtax2_tx: numstr.nullable(),
		/** @type string — Local tax 1 type */
		localtax1_type: z.string().nullable(),
		/** @type string — Local tax 2 type */
		localtax2_type: z.string().nullable(),

		// ── Supplier prices (populated by get_buyprice) ──
		/** @type string — Supplier description */
		desc_supplier: z.string().nullable(),
		/** @type float — Supplier VAT rate */
		vatrate_supplier: numstr.nullable(),
		/** @type string — Supplier default VAT code */
		default_vat_code_supplier: z.string().nullable(),
		/** @type float — Supplier multicurrency price */
		fourn_multicurrency_price: numstr.nullable(),
		/** @type float — Supplier multicurrency unit price */
		fourn_multicurrency_unitprice: numstr.nullable(),
		/** @type float — Supplier multicurrency exchange rate */
		fourn_multicurrency_tx: numstr.nullable(),
		/** @type int — Supplier multicurrency ID */
		fourn_multicurrency_id: z.number().nullable(),
		/** @type string — Supplier multicurrency code */
		fourn_multicurrency_code: z.string().nullable(),
		/** @type float — Supplier packaging */
		packaging: numstr.nullable(),
		/** @type float — Supplier minimum quantity */
		fourn_qty: numstr.nullable(),
		/** @type int — Supplier price ID */
		product_fourn_price_id: z.number().nullable(),
		/** @type float — Buy price (deprecated) */
		buyprice: numstr.nullable(),

		// ── Stock ──
		/** @type int — Real stock (denormalized, conditional on stock right) */
		stock_reel: numstr.nullable(),
		/** @type int — Virtual/theoretical stock (conditional on stock right) */
		stock_theorique: numstr.nullable(),
		/** @type float — Stock alert threshold */
		seuil_stock_alerte: numstr.nullable(),
		/** @type float — Desired stock level */
		desiredstock: numstr.nullable(),
		/** @type int — Default warehouse ID */
		fk_default_warehouse: z.number().nullable(),
		/** @type Record<warehouseId, StockInfo> — Stock per warehouse (loaded by API) */
		stock_warehouse: z.record(z.string(), z.unknown()).nullable(),

		// ── Product attributes ──
		/** @type int — Product lifetime in seconds */
		lifetime: z.number().nullable(),
		/** @type int — Quality control frequency */
		qc_frequency: z.number().nullable(),
		/** @type int — Default workstation ID */
		fk_default_workstation: z.number().nullable(),
		/** @type int — Default BOM ID */
		fk_default_bom: z.number().nullable(),

		// ── Status flags ──
		/** @type int — Deprecated alias for status (to sell) */
		tosell: z.number().nullable(),
		/** @type int — Purchase status (0=not on buy, 1=on buy) */
		status_buy: z.number().nullable(),
		/** @type int — Deprecated alias for status_buy */
		tobuy: z.number().nullable(),
		/** @type int — Deprecated alias for status_batch */
		tobatch: z.number().nullable(),
		/** @type int|null — Finished product nature (0=raw, 1=finished, null) */
		finished: z.number().nullable(),
		/** @type int — Batch/lot management (0=no, 1=yes, 2=unique serial) */
		status_batch: z.number().nullable(),
		/** @type int — Sell-by/eat-by date mandatory */
		sell_or_eat_by_mandatory: z.number().nullable(),
		/** @type string — Batch mask for serial number generation */
		batch_mask: z.string().nullable(),
		/** @type boolean|int — Whether product is used (set by API when requested) */
		is_object_used: z.union([z.boolean(), z.number()]).nullable(),
		/** @type int|string — Mandatory period flag */
		mandatory_period: numstr.nullable(),
		/** @type int — Unit of measurement ID */
		fk_unit: z.number().nullable(),

		// ── Measurements ──
		/** @type float — Weight */
		weight: numstr.nullable(),
		/** @type int — Weight units scale (-3, 0, 3, 6) */
		weight_units: numstr.nullable(),
		/** @type float — Length */
		length: numstr.nullable(),
		/** @type int — Length units scale */
		length_units: numstr.nullable(),
		/** @type float — Width */
		width: numstr.nullable(),
		/** @type int — Width units scale */
		width_units: numstr.nullable(),
		/** @type float — Height */
		height: numstr.nullable(),
		/** @type int — Height units scale */
		height_units: numstr.nullable(),
		/** @type float — Surface */
		surface: numstr.nullable(),
		/** @type int — Surface units scale */
		surface_units: numstr.nullable(),
		/** @type float — Volume */
		volume: numstr.nullable(),
		/** @type int — Volume units scale */
		volume_units: numstr.nullable(),
		/** @type float — Net measure */
		net_measure: numstr.nullable(),
		/** @type int — Net measure units */
		net_measure_units: numstr.nullable(),

		// ── Accountancy ──
		/** @type string — Accountancy code for sell */
		accountancy_code_sell: z.string().nullable(),
		/** @type string — Accountancy code for sell intra-community */
		accountancy_code_sell_intra: z.string().nullable(),
		/** @type string — Accountancy code for sell export */
		accountancy_code_sell_export: z.string().nullable(),
		/** @type string — Accountancy code for buy */
		accountancy_code_buy: z.string().nullable(),
		/** @type string — Accountancy code for buy intra-community */
		accountancy_code_buy_intra: z.string().nullable(),
		/** @type string — Accountancy code for buy export */
		accountancy_code_buy_export: z.string().nullable(),

		// ── Subproducts (enriched by API when includesubproducts=true) ──
		/** @type array — Sub-products arborescence */
		sousprods: z.array(z.record(z.string(), z.unknown())).nullable(),

		// ── Variant (enriched by API when includeparentid=true) ──
		/** @type int|null — Parent product ID for variants */
		fk_product_parent: z.number().nullable(),

		// ── Contacts & linked objects (from CommonObject, not removed for Product) ──
		/** @type array — Contact IDs linked to this object */
		contacts_ids: z.array(z.record(z.string(), z.union([z.string(), z.number()]))).nullable(),
		/** @type Record<objectType, Record<id, id>> — Linked objects IDs */
		linkedObjectsIds: z.record(z.string(), z.record(z.string(), numstr)).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Product extends z.infer<typeof ProductSchema> {}
