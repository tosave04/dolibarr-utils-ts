import { z } from "zod/v4"

/**
 * Shorthand for fields that can be number or string.
 * Dolibarr REST API often serializes PHP int/float as JSON string.
 */
export const numstr = z.union([z.number(), z.string()])

/**
 * Base schema derived from Dolibarr's `CommonObject` class (v22.0.4).
 *
 * Contains ONLY public properties that are:
 * - Explicitly declared in `htdocs/core/class/commonobject.class.php`
 * - NOT removed by `_cleanObjectDatas()` in `htdocs/api/class/api.class.php`
 *
 * This raw schema is NOT partial — use `.extend({...}).partial().catchall(z.any())`
 * in each module to build the final schema.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/core/class/commonobject.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/api/class/api.class.php
 */
export const CommonObjectSchema = z.object({
	// ── Core identifiers ──
	/** @type int — Object ID (rowid) */
	id: z.number().nullable(),
	/** @type int — Entity (multicompany) */
	entity: z.number().nullable(),
	/** @type string — Object reference */
	ref: z.string().nullable(),
	/** @type string — External reference */
	ref_ext: z.string().nullable(),
	/** @type string — Import key */
	import_key: z.string().nullable(),

	// ── Status ──
	/** @type int — Object status */
	status: numstr.nullable(),
	/** @type int — Deprecated alias for status */
	statut: numstr.nullable(),

	// ── Notes ──
	/** @type string — Public note */
	note_public: z.string().nullable(),
	/** @type string — Private note */
	note_private: z.string().nullable(),

	// ── Dates (PHP int timestamp or string) ──
	/** @type int|string — Creation date */
	date_creation: numstr.nullable(),
	/** @type int|string — Last modification date */
	date_modification: numstr.nullable(),
	/** @type int|string — Validation date */
	date_validation: numstr.nullable(),

	// ── User tracking (int IDs) ──
	/** @type int|null — Creator user ID */
	user_creation_id: z.number().nullable(),
	/** @type int|null — Validator user ID */
	user_validation_id: z.number().nullable(),
	/** @type int|null — Last modifier user ID */
	user_modification_id: z.number().nullable(),
	/** @type int|null — Closer user ID */
	user_closing_id: z.number().nullable(),
	/** @type int — Deprecated: use user_creation_id */
	fk_user_creat: z.number().nullable(),
	/** @type int — Deprecated: use user_modification_id */
	fk_user_modif: z.number().nullable(),
	/** @type int|null — Deprecated User object, serialized as ID */
	user_author: z.number().nullable(),
	/** @type int|null — Deprecated User object, serialized as ID */
	user_creation: z.number().nullable(),
	/** @type int|null — Deprecated User object, serialized as ID */
	user_valid: z.number().nullable(),
	/** @type int|null — Deprecated User object, serialized as ID */
	user_validation: z.number().nullable(),
	/** @type int|null — Deprecated User object, serialized as ID */
	user_modification: z.number().nullable(),

	// ── Specimen flag ──
	/** @type int<0,1> — 1 if object is a specimen */
	specimen: z.number().nullable(),

	// ── Relations ──
	/** @type int — Related project ID */
	fk_project: z.number().nullable(),
	/** @type int — Bank account ID */
	fk_account: z.number().nullable(),
	/** @type int — Related contact ID */
	contact_id: z.number().nullable(),
	/** @type string — Origin object type (e.g. 'commande', 'facture') */
	origin_type: z.string().nullable(),
	/** @type int — Origin object ID */
	origin_id: z.number().nullable(),

	// ── Geographic ──
	/** @type int — Country ID */
	country_id: z.number().nullable(),
	/** @type string — ISO country code (2 chars) */
	country_code: z.string().nullable(),
	/** @type int — State/Province ID */
	state_id: z.number().nullable(),

	// ── Document ──
	/** @type string — Canvas name for alternative record */
	canvas: z.string().nullable(),
	/** @type string — Relative path to last generated main document */
	last_main_doc: z.string().nullable(),

	// ── Financial totals (PHP float, serialized as number|string) ──
	/** @type float — Total excl. tax (HT) */
	total_ht: numstr.nullable(),
	/** @type float — Total VAT */
	total_tva: numstr.nullable(),
	/** @type float — Total local tax 1 */
	total_localtax1: numstr.nullable(),
	/** @type float — Total local tax 2 */
	total_localtax2: numstr.nullable(),
	/** @type float — Total incl. tax (TTC) */
	total_ttc: numstr.nullable(),

	// ── Multicurrency ──
	/** @type string — Currency code (e.g. 'EUR', 'USD') */
	multicurrency_code: z.string().nullable(),
	/** @type float — Exchange rate */
	multicurrency_tx: numstr.nullable(),
	/** @type float — Multicurrency total excl. tax */
	multicurrency_total_ht: numstr.nullable(),
	/** @type float — Multicurrency total VAT */
	multicurrency_total_tva: numstr.nullable(),
	/** @type float — Multicurrency total incl. tax */
	multicurrency_total_ttc: numstr.nullable(),

	// ── Payment ──
	/** @type float — Amount already paid */
	totalpaid: numstr.nullable(),

	// ── Person fields (declared in CommonObject) ──
	/** @type string — Name */
	name: z.string().nullable(),
	/** @type string — Lastname */
	lastname: z.string().nullable(),
	/** @type string — Firstname */
	firstname: z.string().nullable(),
	/** @type string — Civility code (deprecated, use civility_code) */
	civility_id: z.string().nullable(),
	/** @type string — Civility code (Mr, Mme, etc.) */
	civility_code: z.string().nullable(),

	// ── Extra fields ──
	/** @type array<string,mixed> — Extrafield values (options_xxx) */
	array_options: z.record(z.string(), z.unknown()).nullable(),
	/** @type array<string,array<string,string>> — Multilingual extra values */
	array_languages: z.record(z.string(), z.record(z.string(), z.string())).nullable(),
})

/**
 * TypeScript interface for CommonObject properties.
 * Extend this in module-specific interfaces.
 */
export interface CommonObject extends z.infer<typeof CommonObjectSchema> {}
