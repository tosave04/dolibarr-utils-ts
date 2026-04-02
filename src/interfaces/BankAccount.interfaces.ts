import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Bank Account (Account class).
 *
 * Extends CommonObjectSchema — no fields omitted since the BankAccounts API
 * `_cleanObjectDatas` override only removes `$rowid` beyond parent cleanup.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/bank/class/account.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/compta/bank/class/api_bankaccounts.class.php
 */
export const BankAccountSchema = CommonObjectSchema
	.extend({
		// ── Bank account info ──
		/** @type string — Account label */
		label: z.string().nullable(),
		/** @type int — Bank account type (deprecated, use type) */
		courant: numstr.nullable(),
		/** @type int|string — Bank account type (TYPE_SAVINGS=0, TYPE_CURRENT=1, TYPE_CASH=2) */
		type: numstr.nullable(),
		/** @type string — Bank name */
		bank: z.string().nullable(),
		/** @type int — Status closed (deprecated, use status) */
		clos: numstr.nullable(),
		/** @type int — Conciliation enabled (1=yes) */
		rappro: numstr.nullable(),
		/** @type string — Webpage URL */
		url: z.string().nullable(),
		/** @type string — Bank code */
		code_banque: z.string().nullable(),
		/** @type string — Branch code */
		code_guichet: z.string().nullable(),
		/** @type string — Account number */
		number: z.string().nullable(),
		/** @type string — RIB control key */
		cle_rib: z.string().nullable(),
		/** @type string — BIC/Swift code */
		bic: z.string().nullable(),
		/** @type string — IBAN number */
		iban: z.string().nullable(),
		/** @type string — IBAN (deprecated, use iban) */
		iban_prefix: z.string().nullable(),
		/** @type string — Bank address (deprecated, use address) */
		domiciliation: z.string().nullable(),
		/** @type string — Bank address */
		address: z.string().nullable(),
		/** @type int — XML SEPA PmtTpInf in CdtTrfTxInf */
		pti_in_ctti: numstr.nullable(),
		/** @type string — Account holder name (deprecated, use owner_name) */
		proprio: z.string().nullable(),
		/** @type string — Account holder name */
		owner_name: z.string().nullable(),
		/** @type string — Account holder address */
		owner_address: z.string().nullable(),
		/** @type string — Account holder zip */
		owner_zip: z.string().nullable(),
		/** @type string — Account holder town */
		owner_town: z.string().nullable(),
		/** @type int — Account holder country ID */
		owner_country_id: numstr.nullable(),
		/** @type string — Account holder country code */
		owner_country_code: z.string().nullable(),
		/** @type string — Notes/comment */
		comment: z.string().nullable(),
		/** @type string — Creditor Identifier (CI) for direct debit */
		ics: z.string().nullable(),
		/** @type string — Creditor Identifier for bank transfer */
		ics_transfer: z.string().nullable(),

		// ── Bank account type library (sequential int keys → JSON array) ──
		/** @type string[] — Translated account type labels [SAVINGS, CURRENT, CASH] */
		type_lib: z.array(z.string()),

		// ── Currency ──
		/** @type string — Currency code (e.g. 'EUR') */
		currency_code: z.string().nullable(),
		/** @type string — Currency code (deprecated, use currency_code) */
		account_currency_code: z.string().nullable(),

		// ── Accounting ──
		/** @type string — Accountancy code */
		account_number: z.string().nullable(),
		/** @type int — Accountancy journal ID */
		fk_accountancy_journal: numstr.nullable(),
		/** @type string — Accountancy journal code */
		accountancy_journal: z.string().nullable(),

		// ── Limits ──
		/** @type float — Authorized minimum balance */
		min_allowed: numstr.nullable(),
		/** @type float — Desired minimum balance */
		min_desired: numstr.nullable(),

		// ── Balance ──
		/** @type int — Date of initial balance */
		date_solde: numstr.nullable(),
		/** @type float — Balance (deprecated, use balance) */
		solde: numstr.nullable(),
		/** @type float — Balance */
		balance: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface BankAccount extends z.infer<typeof BankAccountSchema> {}
