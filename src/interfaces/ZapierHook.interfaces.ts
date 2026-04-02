import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr ZapierHook (Hook) object.
 *
 * Based on htdocs/zapier/class/hook.class.php
 * and htdocs/zapier/class/api_zapier.class.php — _cleanObjectDatas()
 *
 * Zapier API only delegates to parent cleanup.
 * Standalone schema since Hook is a simple ModuleBuilder class.
 */
export const ZapierHookSchema = z
	.object({
		/** @type int|string — Row ID */
		id: numstr.nullable(),
		/** @type int — Entity ID */
		entity: z.number().nullable(),
		/** @type string — Webhook target URL */
		url: z.string().nullable(),
		/** @type string — Event trigger name */
		event: z.string().nullable(),
		/** @type string — Module name */
		module: z.string().nullable(),
		/** @type string — Action name */
		action: z.string().nullable(),
		/** @type int|string — Status (0=draft, 1=active) */
		status: numstr.nullable(),
		/** @type int — User who created the hook (fk_user) */
		fk_user: z.number().nullable(),
		/** @type int|string — Creation date (timestamp) */
		date_creation: numstr.nullable(),
		/** @type int|string — Modification date (timestamp) */
		date_modification: numstr.nullable(),
		/** @type int — Creator user ID */
		fk_user_creat: z.number().nullable(),
		/** @type int — Last modifier user ID */
		fk_user_modif: z.number().nullable(),
		/** @type string — Import key */
		import_key: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ZapierHook extends z.infer<typeof ZapierHookSchema> {}
