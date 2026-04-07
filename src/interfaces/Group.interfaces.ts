import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { UserSchema } from "./User.interfaces.js"

/**
 * Zod schema for a user group (`UserGroup`).
 *
 * Extends `CommonObjectSchema`.
 *
 * Properties sourced from:
 * - `htdocs/user/class/usergroup.class.php` (Dolibarr v22.0.4)
 * - `htdocs/user/class/api_users.class.php` (`listGroups`, `infoGroups`, `_cleanObjectDatas`)
 *
 * Note: `_cleanObjectDatas` in `Users` class unsets:
 * `all_permissions_are_loaded`, `nb_rights`, `lines`, `model_pdf`,
 * `search_sid`, `ldap_sid`, `clicktodial_loaded`, `pass`, `pass_indatabase`,
 * `pass_indatabase_crypted`, `pass_temp`, `api_key`, `clicktodial_password`,
 * `openid`, `total_ht`, `total_tva`, `total_localtax1`, `total_localtax2`,
 * `total_ttc`, `label_incoterms`, `location_incoterms`,
 * `fk_delivery_address`, `fk_incoterms`, `shipping_method_id`,
 * `default_values`, `lastsearch_values`, `lastsearch_values_tmp`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/user/class/usergroup.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/user/class/api_users.class.php
 */
export const GroupSchema = CommonObjectSchema.extend({
	// ── Group info ──
	/** @type string — Group name (deprecated, use name) */
	nom: z.string().nullable(),
	/** @type int<0,1> — Global group flag */
	globalgroup: numstr.nullable(),

	// ── Dates ──
	/** @type int — Date creation record (timestamp) */
	datec: numstr.nullable(),
	/** @type int — Date modification (timestamp) */
	datem: numstr.nullable(),
	/** @type int|string — Timestamp of last modification */
	tms: numstr.nullable(),
	/** @type int|string — Closing date */
	date_cloture: numstr.nullable(),

	// ── Members (User[] — full User objects from user.class.php) ──
	/** @type Record<string, User> — Map of user ID → User object (from listUsersForGroup) */
	members: z.record(z.string(), UserSchema),

	// ── Description ──
	/** @type string — Group description (html) */
	note: z.string().nullable(),

	// ── CommonObject serialization (not in CommonObjectSchema) ──
	/** @type int|string — Generic user reference */
	user: z.record(z.string(), z.unknown()).nullable(),
	/** @type string — Origin type string */
	origin: z.string().nullable(),
	/** @type int — Region ID */
	region_id: numstr.nullable(),
	/** @type int — Barcode type ID */
	barcode_type: numstr.nullable(),
	/** @type string — Barcode type coder */
	barcode_type_coder: z.string().nullable(),
	/** @type int — Payment method ID */
	mode_reglement_id: numstr.nullable(),
	/** @type int — Payment term ID */
	cond_reglement_id: numstr.nullable(),
	/** @type int — Source demand reason ID */
	demand_reason_id: numstr.nullable(),
	/** @type int — Transport mode ID */
	transport_mode_id: numstr.nullable(),
	/** @type int — Bank account line ID */
	fk_bank: numstr.nullable(),

	// ── Contacts & linked objects ──
	/** @type object — External contacts IDs */
	contacts_ids: z.record(z.string(), z.unknown()).nullable(),
	/** @type object — Linked objects map */
	linked_objects: z.record(z.string(), z.unknown()).nullable(),
	/** @type object — Linked objects IDs map */
	linkedObjectsIds: z.record(z.string(), z.unknown()).nullable(),
})
	.partial()
	.catchall(z.any())

export interface Group extends z.infer<typeof GroupSchema> {}
