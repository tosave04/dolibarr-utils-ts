import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Salary object.
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/salaries/class/salary.class.php
 * API _cleanObjectDatas: parent + unset(rowid)
 * Parent removes: fk_bank, fk_projet, note, user, thirdparty, contact, author, project, etc.
 */
export const SalarySchema = CommonObjectSchema.extend({
	// ── Salary-specific fields ──
	/** @type string — Salary payment label */
	label: z.string().nullable(),
	/** @type int — Employee/user ID */
	fk_user: z.number().nullable(),
	/** @type float — Employee base salary (reference, double(24,8)) */
	salary: numstr.nullable(),
	/** @type float|string — Payment amount (double(24,8)) */
	amount: numstr.nullable(),
	/** @type int|string — Payment date (timestamp from jdate) */
	datep: numstr.nullable(),
	/** @type int|string — Value date (timestamp from jdate) */
	datev: numstr.nullable(),
	/** @type int|string — Period start date (timestamp from jdate) */
	datesp: numstr.nullable(),
	/** @type int|string — Period end date (timestamp from jdate) */
	dateep: numstr.nullable(),
	/** @type datetime — Creation date */
	datec: numstr.nullable(),
	/** @type timestamp — Last modification timestamp */
	tms: numstr.nullable(),
	/** @type int — Payment type ID (c_paiement FK) */
	fk_typepayment: z.number().nullable(),
	/** @type int — Payment type ID (= fk_typepayment value from DB) */
	type_payment: z.number().nullable(),
	/** @type string — Payment type code (e.g. 'CHQ', 'VIR') */
	type_payment_code: z.string().nullable(),
	/** @type string — Payment reference number */
	num_payment: z.string().nullable(),
	/** @type int<0,1> — 1 if salary paid completely, 0 otherwise */
	paye: z.number().nullable(),
	/** @type int — Author user ID */
	fk_user_author: z.number().nullable(),
	/** @type int — Bank account ID */
	accountid: z.number().nullable(),
	/** @type float — Remaining amount to pay */
	resteapayer: numstr.nullable(),
})
	.partial()
	.catchall(z.any())

export interface Salary extends z.infer<typeof SalarySchema> {}

/**
 * Zod schema for Dolibarr PaymentSalary object.
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/salaries/class/paymentsalary.class.php
 * API _cleanObjectDatas: parent + unset(rowid)
 * Parent removes: fk_bank, fk_projet, note, user, thirdparty, contact, author, project, etc.
 */
export const PaymentSalarySchema = CommonObjectSchema.extend({
	// ── PaymentSalary-specific fields ──
	/** @type int — Salary ID linked to this payment */
	fk_salary: z.number().nullable(),
	/** @type int — Salary ID (deprecated, use fk_salary) */
	chid: z.number().nullable(),
	/** @type int|string — Creation date (timestamp from jdate) */
	datec: numstr.nullable(),
	/** @type int|string — Payment date (deprecated, use datep) */
	datepaye: numstr.nullable(),
	/** @type int|string — Payment date (timestamp from jdate) */
	datep: numstr.nullable(),
	/** @type int|string — Value date (timestamp) */
	datev: numstr.nullable(),
	/** @type timestamp — Last modification timestamp */
	tms: numstr.nullable(),
	/** @type float — Total payment amount */
	amount: numstr.nullable(),
	/** @type array<float|string> — Amounts per salary ID {salaryId: amount} */
	amounts: z.record(z.string(), numstr).nullable(),
	/** @type float|string — Total amount (deprecated, use amount) */
	total: numstr.nullable(),
	/** @type int — Payment type ID (c_paiement FK) */
	fk_typepayment: z.number().nullable(),
	/** @type string — Payment reference (deprecated, use num_payment) */
	num_paiement: z.string().nullable(),
	/** @type string — Payment reference number */
	num_payment: z.string().nullable(),
	/** @type int — Author user ID */
	fk_user_author: z.number().nullable(),
	/** @type string — Payment type code (from c_paiement JOIN) */
	type_code: z.string().nullable(),
	/** @type string — Payment type label (from c_paiement JOIN) */
	type_label: z.string().nullable(),
	/** @type int — Bank account ID (from bank JOIN) */
	bank_account: z.number().nullable(),
	/** @type int — Bank line ID */
	bank_line: z.number().nullable(),
})
	.partial()
	.catchall(z.any())

export interface PaymentSalary extends z.infer<typeof PaymentSalarySchema> {}
