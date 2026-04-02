import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Bank Account Line (AccountLine class).
 *
 * AccountLine extends CommonObjectLine extends CommonObject.
 * The parent `_cleanObjectDatas` is called directly on AccountLine objects
 * returned by the `GET /bankaccounts/{id}/lines` endpoint — no override.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/bank/class/account.class.php (AccountLine class)
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/bank/class/api_bankaccounts.class.php
 */
export const BankAccountLineSchema = CommonObjectSchema
	.extend({
		// ── Bank line info ──
		/** @type int — Creation date (timestamp) */
		datec: z.string().nullable(),
		/** @type int — Operation date */
		dateo: z.string().nullable(),
		/** @type int — Value date */
		datev: z.string().nullable(),
		/** @type float — Amount in bank account currency */
		amount: numstr.nullable(),
		/** @type float — Amount in company main currency (if different) */
		amount_main_currency: numstr.nullable(),
		/** @type string — Bank transaction line label */
		label: z.string().nullable(),
		/** @type int — Author user ID */
		fk_user_author: numstr.nullable(),
		/** @type int — Reconciliation user ID */
		fk_user_rappro: numstr.nullable(),
		/** @type string — Type of operation (e.g. 'SOLD', 'VIR', 'CHQ', 'CB', 'PPL') */
		fk_type: z.string().nullable(),
		/** @type int — Cheque receipt ID */
		fk_bordereau: numstr.nullable(),
		/** @type string — Bank account ref (from JOIN) */
		bank_account_ref: z.string().nullable(),
		/** @type string — Bank account label (from JOIN) */
		bank_account_label: z.string().nullable(),
		/** @type string — Accountancy account number */
		numero_compte: z.string().nullable(),
		/** @type string — Cheque issuer name */
		emetteur: z.string().nullable(),
		/** @type int<0,1> — 1 if reconciled */
		rappro: numstr.nullable(),
		/** @type string — Bank statement number */
		num_releve: z.string().nullable(),
		/** @type string — Cheque number */
		num_chq: z.string().nullable(),
		/** @type string — Cheque bank name */
		bank_chq: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface BankAccountLine extends z.infer<typeof BankAccountLineSchema> {}
