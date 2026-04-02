import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr ExpenseReportLine objects (ExpenseReportLine class).
 *
 * Standalone schema — does NOT extend CommonObject (lines are sub-objects).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expensereport/class/expensereport.class.php (class ExpenseReportLine)
 */
export const ExpenseReportLineSchema = z
	.object({
		/** @type int — Line ID (rowid) */
		id: z.number().nullable(),
		/** @type int — Line ID alias */
		rowid: z.number().nullable(),
		/** @type string — Comments/description */
		comments: z.string().nullable(),
		/** @type float — Quantity */
		qty: numstr.nullable(),
		/** @type float — Unit price (TTC) */
		value_unit: numstr.nullable(),
		/** @type string — Date of expense */
		date: numstr.nullable(),
		/** @type int|string — Parsed date (jdate) */
		dates: numstr.nullable(),
		/** @type int — Parent expense report ID */
		fk_expensereport: z.number().nullable(),
		/** @type int — Fee type ID (c_type_fees) */
		fk_c_type_fees: z.number().nullable(),
		/** @type int — Expense tax category ID */
		fk_c_exp_tax_cat: z.number().nullable(),
		/** @type int — Project ID (deprecated, use fk_project) */
		fk_projet: z.number().nullable(),
		/** @type int — Project ID */
		fk_project: z.number().nullable(),
		/** @type int — ECM file ID linked to this line */
		fk_ecm_files: z.number().nullable(),
		/** @type string — Fee type code (from c_type_fees) */
		type_fees_code: z.string().nullable(),
		/** @type string — Fee type label (from c_type_fees) */
		type_fees_libelle: z.string().nullable(),
		/** @type string — Fee type accountancy code */
		type_fees_accountancy_code: z.string().nullable(),
		/** @type string — Project reference */
		projet_ref: z.string().nullable(),
		/** @type string — Project title */
		projet_title: z.string().nullable(),
		/** @type int — Line rank/position */
		rang: z.number().nullable(),
		/** @type float — VAT rate */
		vatrate: numstr.nullable(),
		/** @type string — VAT source code */
		vat_src_code: z.string().nullable(),
		/** @type float — VAT rate alias (same as vatrate) */
		tva_tx: numstr.nullable(),
		/** @type float — Local tax 1 rate */
		localtax1_tx: numstr.nullable(),
		/** @type float — Local tax 2 rate */
		localtax2_tx: numstr.nullable(),
		/** @type string — Local tax 1 type */
		localtax1_type: z.string().nullable(),
		/** @type string — Local tax 2 type */
		localtax2_type: z.string().nullable(),
		/** @type float — Total excl. tax */
		total_ht: numstr.nullable(),
		/** @type float — Total VAT */
		total_tva: numstr.nullable(),
		/** @type float — Total incl. tax */
		total_ttc: numstr.nullable(),
		/** @type float — Total local tax 1 */
		total_localtax1: numstr.nullable(),
		/** @type float — Total local tax 2 */
		total_localtax2: numstr.nullable(),
		/** @type int — Multicurrency ID */
		fk_multicurrency: z.number().nullable(),
		/** @type string — Multicurrency code */
		multicurrency_code: z.string().nullable(),
		/** @type float — Multicurrency exchange rate */
		multicurrency_tx: numstr.nullable(),
		/** @type float — Multicurrency total excl. tax */
		multicurrency_total_ht: numstr.nullable(),
		/** @type float — Multicurrency total VAT */
		multicurrency_total_tva: numstr.nullable(),
		/** @type float — Multicurrency total incl. tax */
		multicurrency_total_ttc: numstr.nullable(),
		/** @type string — Rule warning message */
		rule_warning_message: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ExpenseReportLine extends z.infer<typeof ExpenseReportLineSchema> {}

/**
 * Schema for Dolibarr ExpenseReport objects (ExpenseReport class).
 *
 * Extends CommonObjectSchema with ExpenseReport-specific fields from
 * `htdocs/expensereport/class/expensereport.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `ExpenseReports._cleanObjectDatas()` in `api_expensereports.class.php`:
 * parent cleanup + unset fk_statut, statut, user, thirdparty, cond_reglement,
 * shipping_method_id, barcode_type*, code_paiement, code_statut, fk_c_paiement,
 * fk_incoterms, label_incoterms, location_incoterms, mode_reglement_id,
 * cond_reglement_id, name, lastname, firstname, civility_id, contact, contact_id,
 * state, state_id, state_code, country, country_id, country_code, note.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expensereport/class/expensereport.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expensereport/class/api_expensereports.class.php
 */
export const ExpenseReportSchema = CommonObjectSchema.omit({
	// Removed by ExpenseReports._cleanObjectDatas()
	status: true,
	statut: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	contact_id: true,
	country_id: true,
	country_code: true,
	state_id: true,
	totalpaid: true,
})
	.extend({
		// ── Dates ──
		/** @type int|string — Start date of expense report period */
		date_debut: numstr.nullable(),
		/** @type int|string — End date of expense report period */
		date_fin: numstr.nullable(),
		/** @type int|string — Creation date timestamp */
		date_create: numstr.nullable(),
		/** @type int|string — Last modification date timestamp */
		date_modif: numstr.nullable(),
		/** @type int|string — Validation date */
		date_valid: numstr.nullable(),
		/** @type int|string — Approval date */
		date_approve: numstr.nullable(),
		/** @type int|string — Refuse date */
		date_refuse: numstr.nullable(),
		/** @type int|string — Cancellation date */
		date_cancel: numstr.nullable(),
		/** @type int|string — Approbation date (from info()) */
		date_approbation: numstr.nullable(),
		/** @type int — Validation date (deprecated, use date_valid) */
		datevalid: numstr.nullable(),

		// ── User references ──
		/** @type int — User ID the expense report is for (NOT the author) */
		fk_user_author: z.number().nullable(),
		/** @type int — Validator user ID */
		fk_user_validator: z.number().nullable(),
		/** @type int — User who validated */
		fk_user_valid: z.number().nullable(),
		/** @type int — User who approved */
		fk_user_approve: z.number().nullable(),
		/** @type int — User who refused */
		fk_user_refuse: z.number().nullable(),
		/** @type int — User who cancelled */
		fk_user_cancel: z.number().nullable(),
		/** @type int — User ID (generic) */
		fk_user: z.number().nullable(),
		/** @type int — Approver user ID (from info()) */
		user_approve_id: z.number().nullable(),

		// ── User info strings (populated by fetch) ──
		/** @type string — "Firstname Lastname" of user who paid */
		user_paid_infos: z.string().nullable(),
		/** @type string — "Firstname Lastname" of expense report owner */
		user_author_infos: z.string().nullable(),
		/** @type string — "Firstname Lastname" of validator */
		user_validator_infos: z.string().nullable(),
		/** @type string — "Firstname Lastname" of user who validated */
		user_valid_infos: z.string().nullable(),

		// ── Status & Payment ──
		/** @type int — Paid flag (0=not paid, 1=paid) */
		paid: numstr.nullable(),
		/** @type int — Payment mode ID (default 0) */
		modepaymentid: numstr.nullable(),
		/** @type int — Bank account ID */
		fk_bank_account: z.number().nullable(),
		/** @type int — Accounting integration flag */
		integration_compta: z.number().nullable(),

		// ── Refuse/Cancel details ──
		/** @type string — Refusal reason */
		detail_refuse: z.string().nullable(),
		/** @type string — Cancellation reason */
		detail_cancel: z.string().nullable(),

		// ── Rule warning ──
		/** @type string — Rule warning message */
		rule_warning_message: z.string().nullable(),

		// ── Backward compat local taxes ──
		/** @type float — Local tax 1 (backward compat for total_localtax1) */
		localtax1: numstr.nullable(),
		/** @type float — Local tax 2 (backward compat for total_localtax2) */
		localtax2: numstr.nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency ID */
		fk_multicurrency: z.number().nullable(),

		// ── Lines ──
		/** @type ExpenseReportLine[] — Detail lines */
		lines: z.array(ExpenseReportLineSchema),
	})
	.partial()
	.catchall(z.any())

export interface ExpenseReport extends z.infer<typeof ExpenseReportSchema> {}

/**
 * Schema for Dolibarr PaymentExpenseReport objects.
 *
 * Standalone schema — represents a payment entry for an expense report.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/expensereport/class/paymentexpensereport.class.php
 */
export const ExpenseReportPaymentSchema = z
	.object({
		/** @type int — Payment ID */
		id: z.number().nullable(),
		/** @type string — Payment reference */
		ref: z.string().nullable(),
		/** @type int — Expense report ID */
		fk_expensereport: z.number().nullable(),
		/** @type int|string — Creation date */
		datec: numstr.nullable(),
		/** @type int|string — Payment date */
		datep: numstr.nullable(),
		/** @type float — Payment amount */
		amount: numstr.nullable(),
		/** @type int — Payment type ID */
		fk_typepayment: z.number().nullable(),
		/** @type string — Payment number/reference */
		num_payment: z.string().nullable(),
		/** @type string — Note */
		note: z.string().nullable(),
		/** @type int — Bank line ID */
		fk_bank: z.number().nullable(),
		/** @type int — Creator user ID */
		fk_user_creat: z.number().nullable(),
		/** @type int — Last modifier user ID */
		fk_user_modif: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ExpenseReportPayment extends z.infer<typeof ExpenseReportPaymentSchema> {}
