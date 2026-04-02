import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Donation objects (Don class).
 *
 * Extends CommonObjectSchema with Donation-specific fields from
 * `htdocs/don/class/don.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Donations._cleanObjectDatas()` in `api_donations.class.php`:
 * parent cleanup + unset note, address, barcode_type, barcode_type_code,
 * barcode_type_label, barcode_type_coder.
 * None of these additional removals are in CommonObjectSchema, so no .omit() needed.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/don/class/don.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/don/class/api_donations.class.php
 */
export const DonationSchema = CommonObjectSchema
	.extend({
		// ── Donation info ──
		/** @type int|string — Donation date (datedon from llx_don) */
		date: numstr.nullable(),
		/** @type int|string — Creation date timestamp */
		datec: numstr.nullable(),
		/** @type int|string — Last modification date timestamp */
		datem: numstr.nullable(),
		/** @type int|string — Validation date timestamp */
		date_valid: numstr.nullable(),
		/** @type float — Donation amount */
		amount: numstr.nullable(),
		/** @type int<0,1> — Public donation flag (0=private, 1=public) */
		public: numstr.nullable(),
		/** @type int — Paid flag (0=not paid, 1=paid) */
		paid: numstr.nullable(),

		// ── Donor info ──
		/** @type string — Donor company/organization name */
		societe: z.string().nullable(),
		/** @type string — Donor postal code */
		zip: z.string().nullable(),
		/** @type string — Donor city */
		town: z.string().nullable(),
		/** @type string — Donor email */
		email: z.string().nullable(),
		/** @type string — Donor phone number */
		phone: z.string().nullable(),
		/** @type string — Donor mobile phone number */
		phone_mobile: z.string().nullable(),

		// ── Third-party link ──
		/** @type int — Thirdparty ID */
		socid: z.number().nullable(),

		// ── Payment ──
		/** @type int — Payment type ID (fk_typepayment) */
		fk_typepayment: z.number().nullable(),
		/** @type int — Payment mode ID (default 0) */
		modepaymentid: numstr.nullable(),
		/** @type int — Payment mode ID (from fk_payment column) */
		mode_reglement_id: z.number().nullable(),
		/** @type string — Payment mode code (from JOIN c_paiement) */
		mode_reglement_code: z.string().nullable(),
		/** @type string — Payment mode label (from JOIN c_paiement) */
		mode_reglement: z.string().nullable(),
		/** @type string — Payment reference (cheque number, bank transfer ref) */
		num_payment: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Donation extends z.infer<typeof DonationSchema> {}
