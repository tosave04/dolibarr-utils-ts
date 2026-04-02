import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { ContactsIdsSchema } from "./ContactsIds.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a supplier invoice (`FactureFournisseur`).
 *
 * Extends `CommonObjectSchema` — the API `_cleanObjectDatas` in
 * `api_supplier_invoices.class.php` calls parent then unsets:
 * - `rowid` (not in CommonObjectSchema)
 * - `barcode_type*` (not in CommonObjectSchema)
 *
 * No CommonObjectSchema fields are removed by the module override.
 *
 * Properties sourced from:
 * - `htdocs/fourn/class/fournisseur.facture.class.php` (Dolibarr v22.0.4)
 * - `htdocs/fourn/class/api_supplier_invoices.class.php`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fourn/class/fournisseur.facture.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/fourn/class/api_supplier_invoices.class.php
 */
export const SupplierInvoiceSchema = CommonObjectSchema.extend({
	// ── Invoice info ──
	/** @type string — Supplier reference */
	ref_supplier: z.string().nullable(),
	/** @type int — Invoice type (0=standard, 1=replacement, 2=credit note, 3=deposit) */
	type: z.number().nullable(),
	/** @type int — Invoice subtype */
	subtype: z.number().nullable(),
	/** @type int — Thirdparty ID (fk_soc) */
	socid: numstr.nullable(),
	/** @type string — Invoice label (deprecated, use label) */
	libelle: z.string().nullable(),
	/** @type string — Invoice label */
	label: z.string().nullable(),

	// ── Payment status ──
	/** @type int<0,1> — 1 if fully paid (deprecated, use paid) */
	paye: numstr.nullable(),
	/** @type int<0,1> — 1 if fully paid */
	paid: numstr.nullable(),
	/** @type int — Raw DB status (deprecated, use status) */
	fk_statut: numstr.nullable(),

	// ── Close info ──
	/** @type string — Close code (e.g. 'discount_vat', 'badsupplier') */
	close_code: z.string().nullable(),
	/** @type string — Close note */
	close_note: z.string().nullable(),

	// ── Source & related ──
	/** @type int — Source invoice ID (replacement/credit note) */
	fk_facture_source: z.number().nullable(),
	/** @type int<0,1> — VAT reverse charge flag */
	vat_reverse_charge: numstr.nullable(),
	/** @type int — Recurring invoice source ID */
	fk_fac_rec_source: z.number().nullable(),

	// ── User ──
	/** @type int — Author user ID (deprecated, use user_creation_id) */
	author: z.number().nullable(),
	/** @type int — Validated by user ID */
	fk_user_valid: z.number().nullable(),

	// ── Payment terms ──
	/** @type int — Payment condition ID */
	cond_reglement_id: z.number().nullable(),
	/** @type string — Payment condition code */
	cond_reglement_code: z.string().nullable(),
	/** @type string — Payment condition label (deprecated) */
	cond_reglement: z.string().nullable(),
	/** @type string — Payment condition label */
	cond_reglement_label: z.string().nullable(),
	/** @type string — Payment condition text for documents */
	cond_reglement_doc: z.string().nullable(),
	/** @type int — Payment mode ID */
	mode_reglement_id: z.number().nullable(),
	/** @type string — Payment mode code */
	mode_reglement_code: z.string().nullable(),
	/** @type string — Payment mode label (deprecated) */
	mode_reglement: z.string().nullable(),

	// ── Dates ──
	/** @type int|string — Invoice date (datef) */
	date: numstr.nullable(),
	/** @type int|string — Creation date alias (from DB datec) */
	datec: numstr.nullable(),
	/** @type int|string — Modification timestamp (from DB tms) */
	tms: numstr.nullable(),
	/** @type int|string — Payment due date (date_lim_reglement) */
	date_echeance: numstr.nullable(),
	/** @type int|string — Point of tax date */
	date_pointoftax: numstr.nullable(),

	// ── Transport ──
	/** @type int — Transport mode ID (fk_transport_mode) */
	transport_mode_id: z.number().nullable(),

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

	// ── Extra data ──
	/** @type array — Extra parameters (JSON decoded from DB) */
	extraparams: z.union([z.record(z.string(), z.unknown()), z.array(z.record(z.string(), z.unknown()))]).nullable(),

	// ── Lines ──
	/** @type SupplierInvoiceLine[] — Invoice lines */
	lines: z.array(LineSchema).nullable(),

	// ── Linked objects ──
	/** @type ContactsIds[] */
	contacts_ids: z.array(ContactsIdsSchema).nullable(),
	/** @type Record<string, Record<string, number|string>> */
	linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
})
	.partial()
	.catchall(z.any())

export interface SupplierInvoice extends z.infer<typeof SupplierInvoiceSchema> {}
