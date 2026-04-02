import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { ContactsIdsSchema } from "./ContactsIds.interfaces.js"

/**
 * Zod schema for a customer invoice (`Facture`).
 *
 * Extends `CommonObjectSchema` with omission of `canvas` (explicitly
 * removed by `_cleanObjectDatas` in `api_invoices.class.php`).
 *
 * Properties sourced from:
 * - `htdocs/compta/facture/class/facture.class.php` (Dolibarr v22.0.4)
 * - `htdocs/compta/facture/class/api_invoices.class.php` (`_fetch` + `_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/facture/class/facture.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/facture/class/api_invoices.class.php
 */
export const InvoiceSchema = CommonObjectSchema.omit({
	canvas: true,
})
	.extend({
		// ── Thirdparty ──
		/** @type int — Thirdparty ID (fk_soc) */
		socid: z.number().nullable(),

		// ── Customer reference ──
		/** @type string — Customer reference (deprecated, use ref_customer) */
		ref_client: z.string().nullable(),
		/** @type string — Customer reference */
		ref_customer: z.string().nullable(),

		// ── Type & status ──
		/** @type int — Invoice type (0=standard, 1=replacement, 2=credit_note, 3=deposit, 4=proforma, 5=situation) */
		type: z.number().nullable(),
		/** @type int — Invoice subtype */
		subtype: z.number().nullable(),
		/** @type int — Draft flag */
		brouillon: z.number().nullable(),
		/** @type int — Paid flag (1=paid completely, 0 otherwise) */
		paye: z.number().nullable(),

		// ── Dates ──
		/** @type int|string — Invoice date */
		date: numstr.nullable(),
		/** @type int|string — Deprecated modification date (datem) */
		datem: numstr.nullable(),
		/** @type int|string — Expected delivery date */
		delivery_date: numstr.nullable(),
		/** @type int|string — Payment due date */
		date_lim_reglement: numstr.nullable(),
		/** @type int|string — Point of tax date */
		date_pointoftax: numstr.nullable(),
		/** @type int|string — Closing date */
		date_closing: numstr.nullable(),

		// ── Close info ──
		/** @type string — Close code (e.g. 'discount_vat', 'badcustomer', 'abandon', 'replaced') */
		close_code: z.string().nullable(),
		/** @type string — Close note */
		close_note: z.string().nullable(),

		// ── Discount (deprecated) ──
		/** @type float — Deprecated discount percent (now on line level) */
		remise_percent: numstr.nullable(),

		// ── Revenue stamp ──
		/** @type float — Revenue stamp amount */
		revenuestamp: numstr.nullable(),

		// ── Source documents ──
		/** @type int — Source invoice ID (for replacement or credit note) */
		fk_facture_source: z.number().nullable(),
		/** @type int — Recurring invoice source ID */
		fk_fac_rec_source: z.number().nullable(),
		/** @type int — Recurring invoice record ID */
		fac_rec: z.number().nullable(),

		// ── Module / POS source ──
		/** @type string — Module source key (e.g. 'cashdesk', 'takepos') */
		module_source: z.string().nullable(),
		/** @type string — POS source key (e.g. '0', '1') */
		pos_source: z.string().nullable(),

		// ── Payment terms ──
		/** @type int — Payment condition ID */
		cond_reglement_id: z.number().nullable(),
		/** @type string — Payment condition code */
		cond_reglement_code: z.string().nullable(),
		/** @type string — Payment condition label */
		cond_reglement: z.string().nullable(),
		/** @type string — Payment condition label for document */
		cond_reglement_doc: z.string().nullable(),
		/** @type int — Payment mode ID */
		mode_reglement_id: z.number().nullable(),
		/** @type string — Payment mode code */
		mode_reglement_code: z.string().nullable(),
		/** @type string — Payment mode label */
		mode_reglement: z.string().nullable(),

		// ── User references (Facture-specific deprecated aliases) ──
		/** @type int — Author user ID (deprecated, use user_creation_id) */
		fk_user_author: z.number().nullable(),
		/** @type int — Validator user ID (deprecated, use user_validation_id) */
		fk_user_valid: z.number().nullable(),

		// ── Multicurrency (Facture-specific) ──
		/** @type int — Multicurrency record ID */
		fk_multicurrency: z.number().nullable(),

		// ── Situation invoices ──
		/** @type int — Situation cycle reference number */
		situation_cycle_ref: z.number().nullable(),
		/** @type int — Situation counter inside the cycle */
		situation_counter: z.number().nullable(),
		/** @type int — Final situation flag */
		situation_final: z.number().nullable(),
		/** @type array — Previous situation invoices */
		tab_previous_situation_invoice: z.array(z.number()).nullable(),
		/** @type array — Next situation invoices */
		tab_next_situation_invoice: z.array(z.number()).nullable(),

		// ── Retained warranty ──
		/** @type float — Retainage percentage */
		retained_warranty: numstr.nullable(),
		/** @type int|string — Retainage date limit (timestamp) */
		retained_warranty_date_limit: numstr.nullable(),
		/** @type int — Retainage payment condition ID */
		retained_warranty_fk_cond_reglement: z.number().nullable(),

		// ── Incoterms ──
		/** @type int — Incoterm ID */
		fk_incoterms: z.number().nullable(),
		/** @type string — Incoterm label */
		label_incoterms: z.string().nullable(),
		/** @type string — Incoterm location */
		location_incoterms: z.string().nullable(),

		// ── Extra parameters ──
		/** @type object — Extra parameters (JSON-decoded) */
		extraparams: z.record(z.string(), z.unknown()).nullable(),

		// ── Lines ──
		/** @type FactureLigne[] — Invoice lines */
		lines: z.array(LineSchema).nullable(),

		// ── Payment summaries (set by API _fetch) ──
		/** @type float — Total credit notes used */
		totalcreditnotes: numstr.nullable(),
		/** @type float — Total deposits used */
		totaldeposits: numstr.nullable(),
		/** @type float — Remaining amount to pay */
		remaintopay: numstr.nullable(),

		// ── Contacts (set by API _fetch) ──
		/** @type array — External contacts list */
		contacts_ids: z.array(ContactsIdsSchema).nullable(),

		// ── Online payment (set by API _fetch) ──
		/** @type string — Online payment URL */
		online_payment_url: z.string().nullable(),

		// ── Availability ──
		/** @type int — Availability ID */
		availability_id: z.number().nullable(),

		// ── Source ──
		/** @type int — Source value */
		source: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Invoice extends z.infer<typeof InvoiceSchema> {}
