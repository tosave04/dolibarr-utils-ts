import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"
import { LineSchema } from "./Line.interfaces.js"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

/**
 * Zod schema for a supplier proposal / price request (`SupplierProposal`).
 *
 * Extends `CommonObjectSchema` with omission of `name`, `lastname`,
 * `firstname`, `civility_id` (removed by `_cleanObjectDatas` in
 * `api_supplier_proposals.class.php`; also removes `address`, `datec`,
 * `datev` which are not in CommonObjectSchema).
 *
 * Properties sourced from:
 * - `htdocs/supplier_proposal/class/supplier_proposal.class.php` (Dolibarr v22.0.4)
 * - `htdocs/supplier_proposal/class/api_supplier_proposals.class.php` (`get` + `_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/supplier_proposal/class/supplier_proposal.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/supplier_proposal/class/api_supplier_proposals.class.php
 */
export const SupplierProposalSchema = CommonObjectSchema.omit({
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
})
	.extend({
		// ── Thirdparty ──
		/** @type int — Thirdparty / supplier ID (fk_soc) */
		socid: z.number().nullable(),

		// ── Supplier references ──
		/** @type string — Supplier reference (deprecated, use ref_supplier) */
		ref_fourn: z.string().nullable(),
		/** @type string — Supplier reference */
		ref_supplier: z.string().nullable(),

		// ── Dates ──
		/** @type int|string — Proposal date (= date_creation in this class) */
		date: numstr.nullable(),
		/** @type int|string — Expected delivery date */
		delivery_date: numstr.nullable(),

		// ── User references ──
		/** @type int — Author user ID (fk_user_author) */
		user_author_id: z.number().nullable(),

		// ── Payment terms ──
		/** @type int — Payment condition ID */
		cond_reglement_id: z.number().nullable(),
		/** @type string — Payment condition code */
		cond_reglement_code: z.string().nullable(),
		/** @type string — Payment condition label for document */
		cond_reglement_doc: z.string().nullable(),
		/** @type int — Payment mode ID */
		mode_reglement_id: z.number().nullable(),
		/** @type string — Payment mode code */
		mode_reglement_code: z.string().nullable(),

		// ── Shipping ──
		/** @type int|null — Shipping method ID */
		shipping_method_id: z.number().nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency record ID */
		fk_multicurrency: z.number().nullable(),

		// ── Lines ──
		/** @type SupplierProposalLine[] — Proposal lines */
		lines: z.array(LineSchema).nullable(),

		// ── Extra ──
		/** @type Record<string,unknown> — Extra parameters (JSON decoded) */
		extraparams: z.record(z.string(), z.unknown()).nullable(),
		/** @type LinkedObjectsIds — Linked objects (populated by fetchObjectLinked) */
		linkedObjectsIds: LinkedObjectsIdsSchema.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface SupplierProposal extends z.infer<typeof SupplierProposalSchema> {}
