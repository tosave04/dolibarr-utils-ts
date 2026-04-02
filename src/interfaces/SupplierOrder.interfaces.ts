import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a supplier order (`CommandeFournisseur`).
 *
 * Extends `CommonObjectSchema` (no omission — `_cleanObjectDatas` in
 * `api_supplier_orders.class.php` only removes `rowid` + `barcode_type*`,
 * none of which are in CommonObjectSchema).
 *
 * Properties sourced from:
 * - `htdocs/fourn/class/fournisseur.commande.class.php` (Dolibarr v22.0.4)
 * - `htdocs/fourn/class/api_supplier_orders.class.php` (`_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fourn/class/fournisseur.commande.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fourn/class/api_supplier_orders.class.php
 */
export const SupplierOrderSchema = CommonObjectSchema.extend({
	// ── Thirdparty ──
	/** @type int — Thirdparty ID (fk_soc) */
	socid: z.number().nullable(),
	/** @type int — Supplier ID (= socid alias) */
	fourn_id: z.number().nullable(),

	// ── Supplier reference ──
	/** @type string — Supplier order reference */
	ref_supplier: z.string().nullable(),

	// ── Status ──
	/** @type int — Billed flag (0=not billed, 1=billed) */
	billed: z.number().nullable(),

	// ── Payment terms ──
	/** @type int — Payment condition ID (fk_cond_reglement) */
	cond_reglement_id: z.number().nullable(),
	/** @type string — Payment condition code */
	cond_reglement_code: z.string().nullable(),
	/** @type string — Payment condition label */
	cond_reglement_label: z.string().nullable(),
	/** @type string — Payment condition label for documents */
	cond_reglement_doc: z.string().nullable(),
	/** @type int — Payment mode ID (fk_mode_reglement) */
	mode_reglement_id: z.number().nullable(),
	/** @type string — Payment mode code */
	mode_reglement_code: z.string().nullable(),

	// ── Dates ──
	/** @type int|string — Date (= date_commande or date_creation) */
	date: numstr.nullable(),
	/** @type int|string — Order date (when sent to supplier) */
	date_commande: numstr.nullable(),
	/** @type int|string — Expected delivery date */
	delivery_date: numstr.nullable(),
	/** @type int|string — Validation date (from date_valid column) */
	date_valid: numstr.nullable(),
	/** @type int|string — First approval date */
	date_approve: numstr.nullable(),
	/** @type int|string — Second approval date (SUPPLIER_ORDER_3_STEPS_TO_BE_APPROVED) */
	date_approve2: numstr.nullable(),
	/** @type int|string — Payment deadline date */
	date_lim_reglement: numstr.nullable(),

	// ── Discounts ──
	/** @type float — Deprecated discount percent */
	remise_percent: numstr.nullable(),

	// ── Source ──
	/** @type int — Order source (42=replenishment) */
	source: z.number().nullable(),

	// ── User references (SupplierOrder-specific) ──
	/** @type int — Author user ID (fk_user_author) */
	user_author_id: z.number().nullable(),
	/** @type int — First approver user ID (fk_user_approve) */
	user_approve_id: z.number().nullable(),
	/** @type int — Second approver user ID (fk_user_approve2) */
	user_approve_id2: z.number().nullable(),

	// ── Ordering method ──
	/** @type int — Input/ordering method ID (fk_input_method) */
	methode_commande_id: z.number().nullable(),
	/** @type string — Input/ordering method label */
	methode_commande: z.string().nullable(),

	// ── Refusal ──
	/** @type string — Refusal note */
	refuse_note: z.string().nullable(),

	// ── Incoterms ──
	/** @type int — Incoterm record ID */
	fk_incoterms: z.number().nullable(),
	/** @type string — Incoterm label (from join) */
	label_incoterms: z.string().nullable(),
	/** @type string — Incoterm location */
	location_incoterms: z.string().nullable(),

	// ── Multicurrency (SupplierOrder-specific) ──
	/** @type int — Multicurrency record ID */
	fk_multicurrency: z.number().nullable(),

	// ── Lines ──
	/** @type CommandeFournisseurLigne[] — Order lines */
	lines: z.array(LineSchema).nullable(),
	/** @type object — Extra params (JSON encoded in database) */
	extraparams: z.record(z.string(), z.unknown()).nullable(),

	// ── Linked objects (populated by fetchObjectLinked in get()) ──
	/** @type LinkedObjectsIds — Linked objects IDs map */
	linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
})
	.partial()
	.catchall(z.any())

export interface SupplierOrder extends z.infer<typeof SupplierOrderSchema> {}
