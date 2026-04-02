import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Contact objects (Contact class).
 *
 * Extends CommonObjectSchema with Contact-specific fields from
 * `htdocs/contact/class/contact.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Contacts._cleanObjectDatas()` in `api_contacts.class.php`:
 * parent cleanup + unset financial totals.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/contact/class/contact.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/societe/class/api_contacts.class.php
 */
export const ContactSchema = CommonObjectSchema.omit({
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		// ── Civility ──
		/** @type string — Civility code (MR, MME, MLE, etc.) */
		civility_code: z.string().nullable(),
		/** @type string — Civility label (translated) */
		civility: z.string().nullable(),
		/** @type string — Civility code (deprecated, use civility_code) */
		civilite: z.string().nullable(),

		// ── Address ──
		/** @type string — Company alias name */
		name_alias: z.string().nullable(),
		/** @type string — Full address */
		address: z.string().nullable(),
		/** @type string — Postal code */
		zip: z.string().nullable(),
		/** @type string — City */
		town: z.string().nullable(),

		// ── Personal info ──
		/** @type string — Job position/title */
		poste: z.string().nullable(),
		/** @type string — Gender ('man', 'woman', 'other') */
		gender: z.string().nullable(),
		/** @type int|string — Birthday date (timestamp) */
		birthday: numstr.nullable(),
		/** @type int — Birthday alert flag (1=enabled) */
		birthday_alert: z.number().nullable(),
		/** @type string — Photo filename */
		photo: z.string().nullable(),
		/** @type int — Private flag (0=public, 1=private contact) */
		priv: z.number().nullable(),
		/** @type string — Default language code (e.g. 'fr_FR') */
		default_lang: z.string().nullable(),

		// ── Company link ──
		/** @type int — Thirdparty ID */
		socid: z.number().nullable(),
		/** @type int — Thirdparty ID (deprecated, use socid) */
		fk_soc: z.number().nullable(),
		/** @type string — Thirdparty name (from JOIN) */
		socname: z.string().nullable(),

		// ── Status ──
		/** @type string — Contact barcode or code */
		code: z.string().nullable(),

		// ── Contact info ──
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type string — Email address (deprecated, use email) */
		mail: z.string().nullable(),
		/** @type string — Web URL */
		url: z.string().nullable(),
		/** @type int — Opt-out email flag (1=no email) */
		no_email: z.number().nullable(),
		/** @type Record<networkName, url> — Social network URLs */
		socialnetworks: z.record(z.string(), z.string()).nullable(),
		/** @type string — Professional phone */
		phone_pro: z.string().nullable(),
		/** @type string — Personal phone */
		phone_perso: z.string().nullable(),
		/** @type string — Mobile phone */
		phone_mobile: z.string().nullable(),
		/** @type string — Fax number */
		fax: z.string().nullable(),

		// ── References ──
		/** @type int|string — Billing contact reference flag */
		ref_facturation: numstr.nullable(),
		/** @type int|string — Contract contact reference flag */
		ref_contrat: numstr.nullable(),
		/** @type int|string — Order contact reference flag */
		ref_commande: numstr.nullable(),
		/** @type int|string — Proposal contact reference flag */
		ref_propal: numstr.nullable(),

		// ── User link ──
		/** @type int — Linked user ID */
		user_id: z.number().nullable(),
		/** @type string — Linked user login */
		user_login: z.string().nullable(),

		// ── Roles & prospect ──
		/** @type array — Contact roles assigned */
		roles: z.array(z.record(z.string(), z.unknown())),
		/** @type array — Cached prospect statuses */
		cacheprospectstatus: z.array(z.record(z.string(), z.unknown())),
		/** @type string — Prospect level code (e.g. 'PL_LOW', 'PL_MEDIUM', 'PL_HIGH') */
		fk_prospectlevel: z.string().nullable(),
		/** @type int — Commercial status ID (ST_NO, ST_NEVER, ST_TODO, ST_PEND, ST_DONE) */
		stcomm_id: z.number().nullable(),
		/** @type string — Commercial status label */
		statut_commercial: z.string().nullable(),
		/** @type string — Commercial status picto name */
		stcomm_picto: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Contact extends z.infer<typeof ContactSchema> {}
