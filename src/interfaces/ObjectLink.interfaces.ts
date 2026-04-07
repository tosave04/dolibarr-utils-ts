import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Zod schema for the Dolibarr ObjectLink object.
 *
 * Standalone schema (does NOT extend CommonObjectSchema) because
 * `_cleanObjectDatas()` in `api_objectlinks.class.php` removes virtually
 * ALL CommonObject fields, keeping only: id, fk_source, sourcetype,
 * fk_target, targettype, relationtype.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0/htdocs/core/class/objectlink.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0/htdocs/api/class/api_objectlinks.class.php
 */
export const ObjectLinkSchema = z
	.object({
		/** @type int — Object link ID (rowid) */
		id: numstr.nullable(),
		/** @type int — Source object ID (foreign key) */
		fk_source: numstr.nullable(),
		/** @type string — Source object type (e.g. 'propal', 'commande', 'facture') */
		sourcetype: z.string().nullable(),
		/** @type int — Target object ID (foreign key) */
		fk_target: numstr.nullable(),
		/** @type string — Target object type (e.g. 'commande', 'facture', 'subscription') */
		targettype: z.string().nullable(),
		/** @type string|null — Relation type (usually null, but available in DB) */
		relationtype: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ObjectLink extends z.infer<typeof ObjectLinkSchema> {}
