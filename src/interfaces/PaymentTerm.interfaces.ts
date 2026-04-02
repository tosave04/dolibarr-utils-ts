import { z } from "zod/v4"

/**
 * Schema for payment term (c_payment_term dictionary).
 * Endpoint: GET /setup/dictionary/payment_terms
 */
export const PaymentTermSchema = z
	.object({
		/** @type string — Term ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Term code */
		code: z.string().nullable(),
		/** @type string — Sort order */
		sortorder: z.string().nullable(),
		/** @type string — Term label */
		label: z.string().nullable(),
		/** @type string — Invoice label description */
		descr: z.string().nullable(),
		/** @type string — Payment condition type */
		type_cdr: z.string().nullable(),
		/** @type string — Number of days */
		nbjour: z.string().nullable(),
		/** @type string|null — Offset days */
		decalage: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface PaymentTerm extends z.infer<typeof PaymentTermSchema> {}
