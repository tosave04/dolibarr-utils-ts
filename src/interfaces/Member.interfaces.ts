import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Member objects (Adherent class).
 *
 * Extends CommonObjectSchema with Member-specific fields from
 * `htdocs/adherents/class/adherent.class.php` (Dolibarr v22.0.4).
 * Uses `CommonPeople` trait for address/contact fields.
 *
 * `_cleanObjectDatas()` in `api_members.class.php`:
 * - Calls `parent::_cleanObjectDatas()` (removes model_pdf, fk_bank, origin, state_code, country name, etc.)
 * - Additionally removes: subscriptions, fk_incoterms, label_incoterms, location_incoterms,
 *   fk_delivery_address, shipping_method_id, total_ht, total_ttc, total_tva,
 *   total_localtax1, total_localtax2
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/adherent.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/api_members.class.php
 */
export const MemberSchema = CommonObjectSchema.omit({
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		// ── Authentication ──
		/** @type string|null — Member login */
		login: z.string().nullable(),
		/** @type string|null — Clear password in memory */
		pass: z.string().nullable(),
		/** @type string — Clear password in database (if DATABASE_PWD_ENCRYPTED=0) */
		pass_indatabase: z.string().nullable(),
		/** @type string — Encrypted password in database (always defined) */
		pass_indatabase_crypted: z.string().nullable(),

		// ── Member type ──
		/** @type string — Nature: 'phy' (physical person) or 'mor' (moral/company) */
		morphy: z.string().nullable(),
		/** @type int — Member type ID (fk_adherent_type) */
		typeid: z.number().nullable(),
		/** @type string|null — Member type label (from JOIN adherent_type) */
		type: z.string().nullable(),
		/** @type int — Whether member type requires subscription (0=no, 1=yes) */
		need_subscription: z.number().nullable(),

		// ── Identity ──
		/** @type string — Translated civility label (differs from civility_id/civility_code in CommonObject) */
		civility: z.string().nullable(),
		/** @type string — Gender ('man' or 'woman') */
		gender: z.string().nullable(),
		/** @type int|string — Date of birth (timestamp) */
		birth: numstr.nullable(),
		/** @type string|null — Photo filename */
		photo: z.string().nullable(),
		/** @type int<0,1> — Info can be public (0=private, 1=public) */
		public: numstr.nullable(),

		// ── Company link ──
		/** @type string|null — Company name (deprecated, use company) */
		societe: z.string().nullable(),
		/** @type string|null — Company name */
		company: z.string().nullable(),
		/** @type int — Thirdparty ID (deprecated, use socid) */
		fk_soc: z.number().nullable(),
		/** @type int — Thirdparty ID */
		socid: z.number().nullable(),

		// ── Address (from CommonPeople trait, not in CommonObject) ──
		/** @type string — Postal address */
		address: z.string().nullable(),
		/** @type string — Postal/zip code */
		zip: z.string().nullable(),
		/** @type string — City/town */
		town: z.string().nullable(),

		// ── Contact info (from CommonPeople trait + Adherent) ──
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type string — URL / website */
		url: z.string().nullable(),
		/** @type array<string,string> — Social networks (JSON decoded object) */
		socialnetworks: z.record(z.string(), z.string()).nullable(),
		/** @type string — Professional phone number */
		phone: z.string().nullable(),
		/** @type string — Personal phone number */
		phone_perso: z.string().nullable(),
		/** @type string — Mobile phone number */
		phone_mobile: z.string().nullable(),

		// ── Dates (specific to Adherent, aliases of CommonObject dates) ──
		/** @type int — Creation date timestamp (datec from DB) */
		datec: numstr.nullable(),
		/** @type int — Last modification date timestamp (tms from DB) */
		datem: numstr.nullable(),
		/** @type int|string — Validation date timestamp */
		datevalid: numstr.nullable(),
		/** @type int|string — Subscription end date */
		datefin: numstr.nullable(),

		// ── Language ──
		/** @type string — Default language code (e.g. 'en_US', 'fr_FR') */
		default_lang: z.string().nullable(),

		// ── User link ──
		/** @type int|null — Linked user ID (from llx_user.fk_member) */
		user_id: z.number().nullable(),
		/** @type string|null — Linked user login (from JOIN llx_user) */
		user_login: z.string().nullable(),

		// ── Subscription summary (populated by fetch_subscriptions) ──
		/** @type int|string|null — First subscription creation date */
		first_subscription_date: numstr.nullable(),
		/** @type int|string|null — First subscription start date */
		first_subscription_date_start: numstr.nullable(),
		/** @type int|string|null — First subscription end date */
		first_subscription_date_end: numstr.nullable(),
		/** @type float|null — First subscription amount */
		first_subscription_amount: numstr.nullable(),
		/** @type int|string|null — Last subscription creation date */
		last_subscription_date: numstr.nullable(),
		/** @type int|string|null — Last subscription start date */
		last_subscription_date_start: numstr.nullable(),
		/** @type int|string|null — Last subscription end date */
		last_subscription_date_end: numstr.nullable(),
		/** @type float|null — Last subscription amount */
		last_subscription_amount: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Member extends z.infer<typeof MemberSchema> {}

/**
 * Schema for Dolibarr Member Type objects (AdherentType class).
 *
 * Standalone schema (not extending CommonObject) because `_cleanObjectDatas()`
 * in `api_members.class.php` removes most CommonObject fields for AdherentType:
 * linkedObjectsIds, context, canvas, fk_project, contact, contact_id, thirdparty,
 * user, origin, origin_id, ref_ext, country, country_id, country_code, barcode_type*,
 * mode_reglement_id, cond_reglement_id, cond_reglement, fk_delivery_address,
 * shipping_method_id, model_pdf, fk_account, note_public, note_private, fk_incoterms,
 * label_incoterms, location_incoterms, name, lastname, firstname, civility_id,
 * total_ht, total_tva, total_localtax1, total_localtax2, total_ttc.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/adherent_type.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/api_members.class.php
 */
export const MemberTypeSchema = z
	.object({
		/** @type int — Member type ID (rowid) */
		id: z.number().nullable(),
		/** @type int — Entity (multicompany) */
		entity: z.number().nullable(),
		/** @type string — Member type label */
		label: z.string().nullable(),
		/** @type string — Nature: 'phy', 'mor' or empty (both) */
		morphy: z.string().nullable(),
		/** @type int — Status (0=disabled, 1=enabled) */
		statut: numstr.nullable(),
		/** @type int — Status (alias of statut) */
		status: numstr.nullable(),
		/** @type int<0,1> — Whether type requires subscription (from 'subscription' column) */
		subscription: numstr.nullable(),
		/** @type float — Default subscription amount hint */
		amount: numstr.nullable(),
		/** @type string — Subscription duration (e.g. '1y', '6m') */
		duration: z.string().nullable(),
		/** @type string — Email template for validation */
		mail_valid: z.string().nullable(),
		/** @type int<0,1> — Whether members of this type can vote */
		vote: numstr.nullable(),
		/** @type array<string,mixed> — Extrafield values */
		array_options: z.record(z.string(), z.unknown()).nullable(),
		/** @type int|string — Creation date */
		date_creation: numstr.nullable(),
		/** @type int|string — Last modification date */
		date_modification: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface MemberType extends z.infer<typeof MemberTypeSchema> {}
