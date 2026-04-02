import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr WebhookTarget (Target) object.
 *
 * Based on htdocs/webhook/class/target.class.php
 * and htdocs/webhook/class/api_webhook.class.php — _cleanObjectDatas()
 *
 * Webhook API removes almost all CommonObject fields.
 * Standalone schema since very few CommonObjectSchema fields survive.
 */
export const WebhookTargetSchema = z
	.object({
		/** @type int|string — Row ID */
		id: numstr.nullable(),
		/** @type int — Entity ID */
		entity: z.number().nullable(),
		/** @type string — Target URL to call */
		url: z.string().nullable(),
		/** @type string — Trigger codes (comma-separated) */
		trigger_codes: z.string().nullable(),
		/** @type int|string — Status (0=draft, 1=active) */
		status: numstr.nullable(),
		/** @type int|string — Creation date (timestamp) */
		date_creation: numstr.nullable(),
		/** @type int — Creator user ID */
		fk_user_creat: z.number().nullable(),
		/** @type int — Last modifier user ID */
		fk_user_modif: z.number().nullable(),
		/** @type string — Import key */
		import_key: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface WebhookTarget extends z.infer<typeof WebhookTargetSchema> {}
