import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr User object.
 *
 * Based on htdocs/user/class/user.class.php — User::fetch()
 * and htdocs/user/class/api_users.class.php — _cleanObjectDatas()
 *
 * User API removes: total_*, security fields (pass, api_key, etc.),
 * lines, model_pdf, incoterms-related fields
 */
export const UserSchema = CommonObjectSchema.omit({
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		// ── Status ──
		/** @type int|string — Employee flag (0=internal user, 1=employee) */
		employee: numstr.nullable(),

		// ── Personal info ──
		/** @type string — Gender (man, woman, other) */
		gender: z.string().nullable(),
		/** @type int|string — Birth date (timestamp) */
		birth: numstr.nullable(),
		/** @type string — Login name */
		login: z.string().nullable(),
		/** @type string — Photo filename */
		photo: z.string().nullable(),
		/** @type string — User language code (e.g. fr_FR) */
		lang: z.string().nullable(),
		/** @type string — User color */
		color: z.string().nullable(),

		// ── Contact ──
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type string — Personal email */
		personal_email: z.string().nullable(),
		/** @type Record<string,string> — Social networks {network: value} */
		socialnetworks: z.record(z.string(), z.string()).nullable(),
		/** @type string — Office phone number */
		office_phone: z.string().nullable(),
		/** @type string — Office fax number */
		office_fax: z.string().nullable(),
		/** @type string — User mobile phone */
		user_mobile: z.string().nullable(),
		/** @type string — Personal mobile phone */
		personal_mobile: z.string().nullable(),
		/** @type string — Address */
		address: z.string().nullable(),
		/** @type string — Zip/postal code */
		zip: z.string().nullable(),
		/** @type string — Town/city */
		town: z.string().nullable(),
		/** @type int — Region ID */
		region_id: z.number().nullable(),

		// ── Job & HR ──
		/** @type string — Job title */
		job: z.string().nullable(),
		/** @type string — Email signature */
		signature: z.string().nullable(),
		/** @type int|string — Admin flag (0=user, 1=admin, 2=superadmin) */
		admin: numstr.nullable(),
		/** @type float|string — Monthly salary */
		salary: numstr.nullable(),
		/** @type float|string — Extra salary */
		salaryextra: numstr.nullable(),
		/** @type float|string — Hourly cost (THM) */
		thm: numstr.nullable(),
		/** @type float|string — Daily cost (TJM) */
		tjm: numstr.nullable(),
		/** @type float|string — Weekly hours */
		weeklyhours: numstr.nullable(),
		/** @type int|string — Employment start date (timestamp) */
		dateemployment: numstr.nullable(),
		/** @type int|string — Employment end date (timestamp) */
		dateemploymentend: numstr.nullable(),
		/** @type int — Default expense tax category ID */
		default_c_exp_tax_cat: z.number().nullable(),
		/** @type string — Employee reference */
		ref_employee: z.string().nullable(),
		/** @type string — National registration number */
		national_registration_number: z.string().nullable(),
		/** @type float|string — Default range */
		default_range: numstr.nullable(),
		/** @type int — Default warehouse ID */
		fk_warehouse: z.number().nullable(),

		// ── Foreign keys ──
		/** @type int|string — Linked thirdparty ID */
		socid: numstr.nullable(),
		/** @type int — Linked member ID */
		fk_member: z.number().nullable(),
		/** @type int — Parent user ID (hierarchy) */
		fk_user: z.number().nullable(),
		/** @type int — Expense report validator user ID */
		fk_user_expense_validator: z.number().nullable(),
		/** @type int — Holiday validator user ID */
		fk_user_holiday_validator: z.number().nullable(),

		// ── Click-to-dial ──
		/** @type string — Click-to-dial URL */
		clicktodial_url: z.string().nullable(),
		/** @type string — Click-to-dial login */
		clicktodial_login: z.string().nullable(),
		/** @type string — Click-to-dial phone extension */
		clicktodial_poste: z.string().nullable(),

		// ── Login tracking ──
		/** @type int|string — Last login date (timestamp) */
		datelastlogin: numstr.nullable(),
		/** @type int|string — Previous login date (timestamp) */
		datepreviouslogin: numstr.nullable(),
		/** @type string — Last login IP address */
		iplastlogin: z.string().nullable(),
		/** @type string — Previous login IP address */
		ippreviouslogin: z.string().nullable(),
		/** @type int|string — Validity start date (timestamp) */
		datestartvalidity: numstr.nullable(),
		/** @type int|string — Validity end date (timestamp) */
		dateendvalidity: numstr.nullable(),

		// ── Rights & groups ──
		/** @type Record<string,unknown> — User rights tree */
		rights: z.record(z.string(), z.unknown()).nullable(),
		/** @type Record<string,unknown> — User group list */
		user_group_list: z.record(z.string(), z.unknown()).nullable(),
		/** @type Record<string,unknown> — User configuration */
		conf: z.record(z.string(), z.unknown()).nullable(),
		/** @type object[] — Child users */
		users: z.array(z.record(z.string(), z.unknown())).nullable(),
		/** @type Record<string,unknown> — Parent-of mapping */
		parentof: z.record(z.string(), z.unknown()).nullable(),

		// ── Accounting ──
		/** @type string — Accountancy code */
		accountancy_code: z.string().nullable(),

		// ── Dates ──
		/** @type int|string — Creation date (timestamp) */
		datec: numstr.nullable(),
		/** @type int|string — Modification date (timestamp) */
		datem: numstr.nullable(),

		// ── Misc ──
		/** @type int — List display limit */
		liste_limit: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface User extends z.infer<typeof UserSchema> {}
