import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for a stock movement (`MouvementStock`).
 *
 * Extends `CommonObjectSchema` — the API `_cleanObjectDatas` in
 * `api_stockmovements.class.php` calls parent then unsets many fields:
 * `canvas`, `name`, `lastname`, `firstname`, `civility_id`,
 * `location_incoterms`, `label_incoterms`, `fk_incoterms`, `lines`,
 * `total_ht/tva/localtax1/localtax2/ttc`, `note/note_private/note_public`,
 * `shipping_method_id`, `fk_account`, `model_pdf`, `fk_delivery_address`,
 * `cond_reglement/cond_reglement_id/mode_reglement_id`,
 * `barcode_type*`, `country_id/country_code/country`,
 * `contact/contact_id`, `thirdparty`, `user`, `fk_project`, `project`
 *
 * Properties sourced from:
 * - `htdocs/product/stock/class/mouvementstock.class.php` (Dolibarr v22.0.4)
 * - `htdocs/product/stock/class/api_stockmovements.class.php`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/product/stock/class/mouvementstock.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/product/stock/class/api_stockmovements.class.php
 */
export const StockMovementSchema = CommonObjectSchema.omit({
	canvas: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	civility_code: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	note_public: true,
	note_private: true,
	fk_account: true,
	country_id: true,
	country_code: true,
	contact_id: true,
	fk_project: true,
})
	.extend({
		// ── Movement info ──
		/** @type int — Product ID (fk_product) */
		product_id: z.number().nullable(),
		/** @type int — Warehouse ID (fk_entrepot) */
		warehouse_id: z.number().nullable(),
		/** @type float|string — Quantity moved */
		qty: numstr.nullable(),
		/** @type int|string — Movement type (0=entry, 1=exit, 2=transfer, 3=produced) */
		type: numstr.nullable(),
		/** @type float|string — Unit price at time of movement */
		price: numstr.nullable(),
		/** @type string — Movement label */
		label: z.string().nullable(),
		/** @type string — Inventory code */
		inventorycode: z.string().nullable(),

		// ── Batch ──
		/** @type string — Batch/lot number */
		batch: z.string().nullable(),
		/** @type string — Eat-by date (DLUO) */
		eatby: z.string().nullable(),
		/** @type string — Sell-by date (DLC) */
		sellby: z.string().nullable(),

		// ── Timestamps ──
		/** @type int|string — Last modification timestamp (DB tms) */
		tms: numstr.nullable(),
		/** @type int|string — Movement date */
		datem: numstr.nullable(),

		// ── User ──
		/** @type int — Author user ID */
		fk_user_author: z.number().nullable(),

		// ── Origin (deprecated) ──
		/** @type int — Deprecated, use origin_id */
		fk_origin: z.number().nullable(),
		/** @type string — Deprecated, use origin_type */
		origintype: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface StockMovement extends z.infer<typeof StockMovementSchema> {}
