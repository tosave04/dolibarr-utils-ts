import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { ContactsIdsSchema } from "./ContactsIds.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a customer order (`Commande`).
 *
 * Extends `CommonObjectSchema` (no omission — `canvas` is NOT removed
 * by `_cleanObjectDatas` in `api_orders.class.php`).
 *
 * Properties sourced from:
 * - `htdocs/commande/class/commande.class.php` (Dolibarr v22.0.4)
 * - `htdocs/commande/class/api_orders.class.php` (`_fetch` + `_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/commande/class/commande.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/commande/class/api_orders.class.php
 */
export const OrderSchema = CommonObjectSchema.extend({
	// ── Thirdparty ──
	/** @type int — Thirdparty ID (fk_soc) */
	socid: z.number().nullable(),
	/** @type int — Contact ID */
	contactid: z.number().nullable(),

	// ── Customer reference ──
	/** @type string — Customer ref (deprecated, use ref_customer) */
	ref_client: z.string().nullable(),
	/** @type string — Customer reference */
	ref_customer: z.string().nullable(),

	// ── Status ──
	/** @type int — Billed flag (1=billed, 0=not billed) */
	billed: z.number().nullable(),
	/** @type int — Draft flag */
	brouillon: z.number().nullable(),
	/** @type int — Signed status (0=NoSignature, 1=SignedBySender, 2=SignedByReceiver, 9=SignedByAll) */
	signed_status: z.number().nullable(),

	// ── Payment terms ──
	/** @type int — Payment condition ID */
	cond_reglement_id: z.number().nullable(),
	/** @type string — Payment condition code */
	cond_reglement_code: z.string().nullable(),
	/** @type string — Payment condition label */
	cond_reglement: z.string().nullable(),
	/** @type string — Payment condition label for document */
	cond_reglement_doc: z.string().nullable(),
	/** @type float|string — Deposit percent for payment terms */
	deposit_percent: numstr.nullable(),
	/** @type int — Payment mode ID */
	mode_reglement_id: z.number().nullable(),
	/** @type string — Payment mode code */
	mode_reglement_code: z.string().nullable(),
	/** @type string — Payment mode label */
	mode_reglement: z.string().nullable(),

	// ── Availability / Demand ──
	/** @type int — Availability delivery time ID */
	availability_id: z.number().nullable(),
	/** @type string — Availability delivery time code */
	availability_code: z.string().nullable(),
	/** @type string — Availability delivery time label */
	availability: z.string().nullable(),
	/** @type int — Source demand reason ID */
	demand_reason_id: z.number().nullable(),
	/** @type string — Source demand reason code */
	demand_reason_code: z.string().nullable(),

	// ── Dates ──
	/** @type int|string — Order date */
	date: numstr.nullable(),
	/** @type int|string — Order date (deprecated alias) */
	date_commande: numstr.nullable(),
	/** @type int|string — Expected delivery/shipment date */
	delivery_date: numstr.nullable(),
	/** @type int|string — Payment deadline date */
	date_lim_reglement: numstr.nullable(),
	/** @type int|string — Closing date */
	date_cloture: numstr.nullable(),

	// ── Discounts ──
	/** @type int — Discount exception ID */
	fk_remise_except: z.number().nullable(),
	/** @type float|string — Discount percent */
	remise_percent: numstr.nullable(),
	/** @type float|string — Absolute discount */
	remise_absolue: numstr.nullable(),
	/** @type float|string — Deprecated discount amount */
	remise: numstr.nullable(),

	// ── Source / Warehouse ──
	/** @type int|null — Order source (how we received the sale order) */
	source: z.number().nullable(),
	/** @type int — Warehouse ID */
	warehouse_id: z.number().nullable(),

	// ── Shipping ──
	/** @type int — Shipping method ID */
	shipping_method_id: z.number().nullable(),
	/** @type int — Delivery address ID */
	fk_delivery_address: z.number().nullable(),

	// ── Module / POS source ──
	/** @type string — Module source key (e.g. 'cashdesk', 'takepos') */
	module_source: z.string().nullable(),
	/** @type string — POS source key (e.g. '0', '1') */
	pos_source: z.string().nullable(),

	// ── User references (Commande-specific aliases) ──
	/** @type int — Author user ID */
	user_author_id: z.number().nullable(),
	/** @type int — Validator user ID (from fk_user_valid) */
	fk_user_valid: z.number().nullable(),
	/** @type int — Closer user ID (from fk_user_cloture) */
	fk_user_cloture: z.number().nullable(),

	// ── Incoterms ──
	/** @type int — Incoterm record ID */
	fk_incoterms: z.number().nullable(),
	/** @type string — Incoterm label */
	label_incoterms: z.string().nullable(),
	/** @type string — Incoterm location */
	location_incoterms: z.string().nullable(),

	// ── Multicurrency (Commande-specific) ──
	/** @type int — Multicurrency record ID */
	fk_multicurrency: z.number().nullable(),

	// ── Document ──
	/** @type string — PDF model template name */
	model_pdf: z.string().nullable(),

	// ── Lines ──
	/** @type OrderLine[] — Order lines array */
	lines: z.array(LineSchema).nullable(),
	/** @type object — Extra params (JSON encoded in database) */
	extraparams: z.record(z.string(), z.unknown()).nullable(),

	// ── Shipments ──
	/** @type object — Expeditions (qty shipped per line) */
	expeditions: z.record(z.string(), z.unknown()).nullable(),

	// ── Online payment ──
	/** @type string — Online payment URL (added by API) */
	online_payment_url: z.string().nullable(),

	// ── Contacts & linked objects (added by API) ──
	/** @type ContactsIds[] — External contacts IDs */
	contacts_ids: z.array(ContactsIdsSchema).nullable(),
	/** @type object — Linked objects map */
	linked_objects: z.record(z.string(), z.unknown()).nullable(),
	/** @type LinkedObjectsIds — Linked objects IDs map (fully loaded) */
	linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
	/** @type boolean[] — Linked objects full loaded flags */
	linkedObjectsFullLoaded: z.array(z.boolean()).nullable(),
})
	.partial()
	.catchall(z.any())

export interface Order extends z.infer<typeof OrderSchema> {}
