import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { ContactsIdsSchema } from "./ContactsIds.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a commercial proposal (`Propal`).
 *
 * Extends `CommonObjectSchema` with omission of `name`, `lastname`,
 * `firstname`, `civility_id` (removed by `_cleanObjectDatas` in
 * `api_proposals.class.php`; also removes `note`, `address` which are
 * not in CommonObjectSchema).
 *
 * Properties sourced from:
 * - `htdocs/comm/propal/class/propal.class.php` (Dolibarr v22.0.4)
 * - `htdocs/comm/propal/class/api_proposals.class.php` (`_fetch` + `_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/comm/propal/class/propal.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/comm/propal/class/api_proposals.class.php
 */
export const ProposalSchema = CommonObjectSchema.omit({
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
})
	.extend({
		// ── Thirdparty ──
		/** @type int — Thirdparty ID (fk_soc) */
		socid: z.number().nullable(),
		/** @type int — Contact ID */
		contactid: z.number().nullable(),

		// ── Customer reference ──
		/** @type string — Customer ref (deprecated, use ref_customer) */
		ref_client: z.string().nullable(),
		/** @type string — Customer reference */
		ref_customer: z.string().nullable(),

		// ── Dates ──
		/** @type int|string — Creation date (deprecated, use date_creation) */
		datec: numstr.nullable(),
		/** @type int|string — Validation date (deprecated, use date_validation) */
		datev: numstr.nullable(),
		/** @type int|string — Signature date */
		date_signature: numstr.nullable(),
		/** @type int|string — Proposal date */
		date: numstr.nullable(),
		/** @type int|string — Proposal date (deprecated alias) */
		datep: numstr.nullable(),
		/** @type int|string — End of validity date */
		fin_validite: numstr.nullable(),
		/** @type int|null — Expected delivery date */
		delivery_date: numstr.nullable(),

		// ── Validity ──
		/** @type int|string — Validity duration in days */
		duree_validite: numstr.nullable(),

		// ── User references ──
		/** @type int — Author user ID (fk_user_author) */
		user_author_id: z.number().nullable(),

		// ── Pricing (deprecated aliases) ──
		/** @type float — Deprecated alias for total_ht */
		price: numstr.nullable(),
		/** @type float — Deprecated alias for total_tva */
		tva: numstr.nullable(),
		/** @type float — Deprecated alias for total_ttc */
		total: numstr.nullable(),

		// ── Discounts ──
		/** @type float|string — Line discount percent */
		remise_percent: numstr.nullable(),
		/** @type float — Deprecated discount amount */
		remise: numstr.nullable(),
		/** @type float — Absolute discount */
		remise_absolue: numstr.nullable(),

		// ── Payment terms ──
		/** @type int — Payment condition ID */
		cond_reglement_id: z.number().nullable(),
		/** @type string — Payment condition code */
		cond_reglement_code: z.string().nullable(),
		/** @type string — Payment condition label for document */
		cond_reglement_doc: z.string().nullable(),
		/** @type float|string — Deposit percent for payment terms */
		deposit_percent: numstr.nullable(),
		/** @type int — Payment mode ID */
		mode_reglement_id: z.number().nullable(),
		/** @type string — Payment mode code */
		mode_reglement_code: z.string().nullable(),

		// ── Availability / Demand ──
		/** @type int — Deprecated delivery address ID */
		fk_address: z.number().nullable(),
		/** @type int|null — Availability delivery time ID */
		availability_id: z.number().nullable(),
		/** @type string — Availability delivery time code */
		availability_code: z.string().nullable(),
		/** @type string — Availability delivery time label */
		availability: z.string().nullable(),
		/** @type int — Source demand reason ID */
		demand_reason_id: z.number().nullable(),
		/** @type string — Source demand reason code */
		demand_reason_code: z.string().nullable(),
		/** @type string — Source demand reason label */
		demand_reason: z.string().nullable(),

		// ── Shipping / Warehouse ──
		/** @type int|null — Shipping method ID */
		shipping_method_id: z.number().nullable(),
		/** @type int|null — Warehouse ID */
		warehouse_id: z.number().nullable(),

		// ── Incoterms ──
		/** @type int — Incoterm record ID */
		fk_incoterms: z.number().nullable(),
		/** @type string — Incoterm label */
		label_incoterms: z.string().nullable(),
		/** @type string — Incoterm location */
		location_incoterms: z.string().nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency record ID */
		fk_multicurrency: z.number().nullable(),

		// ── Lines ──
		/** @type PropaleLigne[] — Proposal lines array */
		lines: z.array(LineSchema).nullable(),
		/** @type object — Extra params (JSON encoded in database) */
		extraparams: z.record(z.string(), z.unknown()).nullable(),

		// ── Contacts & linked objects (added by API) ──
		/** @type ContactsIds[] — External contacts IDs */
		contacts_ids: z.array(ContactsIdsSchema).nullable(),
		/** @type ContactsIds[] — Internal contacts IDs */
		contacts_ids_internal: z.array(ContactsIdsSchema).nullable(),
		/** @type LinkedObjectsIds — Linked objects IDs map */
		linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Proposal extends z.infer<typeof ProposalSchema> {}
