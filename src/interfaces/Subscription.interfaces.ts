import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for a member subscription (`Subscription`).
 *
 * Extends `CommonObjectSchema` — no `_cleanObjectDatas` override in
 * `api_subscriptions.class.php`, only parent cleanup applies.
 *
 * Properties sourced from:
 * - `htdocs/adherents/class/subscription.class.php` (Dolibarr v22.0.4)
 * - `htdocs/adherents/class/api_subscriptions.class.php`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/subscription.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/adherents/class/api_subscriptions.class.php
 */
export const SubscriptionSchema = CommonObjectSchema.extend({
	// ── Subscription info ──
	/** @type int — Member ID (fk_adherent) */
	fk_adherent: z.number().nullable(),
	/** @type int|string — Subscription start date */
	dateh: numstr.nullable(),
	/** @type int|string — Subscription end date */
	datef: numstr.nullable(),
	/** @type float|string — Subscription amount */
	amount: numstr.nullable(),
	/** @type int — Member type ID */
	fk_type: z.number().nullable(),

	// ── Dates ──
	/** @type int|string — Creation date alias (from DB datec) */
	datec: numstr.nullable(),
	/** @type int|string — Modification date alias (from DB tms) */
	datem: numstr.nullable(),
})
	.partial()
	.catchall(z.any())

export interface Subscription extends z.infer<typeof SubscriptionSchema> {}
