import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"

/**
 * Schema for Dolibarr Contract (Contrat) objects.
 *
 * Extends CommonObjectSchema with Contract-specific fields from
 * `htdocs/contrat/class/contrat.class.php` (Dolibarr v22.0.4).
 *
 * API override (`api_contracts.class.php`): parent + unset address, civility_id.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/contrat/class/contrat.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/contrat/class/api_contracts.class.php
 */
export const ContractSchema = CommonObjectSchema.omit({
	civility_id: true,
})
	.extend({
		// ── Contract references ──
		/** @type string — Customer reference */
		ref_customer: z.string().nullable(),
		/** @type string — Supplier reference */
		ref_supplier: z.string().nullable(),

		// ── Third-party link ──
		/** @type int — Thirdparty ID */
		socid: z.number().nullable(),
		/** @type int — Thirdparty ID (deprecated, use socid) */
		fk_soc: z.number().nullable(),

		// ── User references ──
		/** @type int — Author user ID (deprecated, use user_author_id) */
		fk_user_author: z.number().nullable(),
		/** @type int — Author user ID */
		user_author_id: z.number().nullable(),

		// ── Dates ──
		/** @type int|string — Contract date (timestamp) */
		date_contrat: numstr.nullable(),

		// ── Signature ──
		/** @type int — Signed status (0=not signed, 1=signed sender, 2=signed receiver, 3=all signed, 9=refused) */
		signed_status: z.number().nullable(),

		// ── Commercial follow-up ──
		/** @type int — Commercial signature user ID */
		commercial_signature_id: z.number().nullable(),
		/** @type int — Follow-up commercial user ID */
		commercial_suivi_id: z.number().nullable(),
		/** @type int — Commercial signature user ID (deprecated, use commercial_signature_id) */
		fk_commercial_signature: z.number().nullable(),
		/** @type int — Follow-up commercial user ID (deprecated, use commercial_suivi_id) */
		fk_commercial_suivi: z.number().nullable(),

		// ── Extra parameters ──
		/** @type string — Extra parameters (serialized JSON) */
		extraparams: z.string().nullable(),

		// ── Lines ──
		/** @type ContractLine[] — Contract lines (services) */
		lines: z.array(LineSchema),

		// ── Service counts (computed by fetch_lines) ──
		/** @type int — Total number of services */
		nbofservices: z.number().nullable(),
		/** @type int — Number of services waiting start */
		nbofserviceswait: z.number().nullable(),
		/** @type int — Number of services opened/running */
		nbofservicesopened: z.number().nullable(),
		/** @type int — Number of services expired */
		nbofservicesexpired: z.number().nullable(),
		/** @type int — Number of services closed */
		nbofservicesclosed: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Contract extends z.infer<typeof ContractSchema> {}
