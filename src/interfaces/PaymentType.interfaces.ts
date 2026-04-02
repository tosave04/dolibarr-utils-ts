import { z } from "zod/v4"

/**
 * Schema for payment type (c_paiement dictionary).
 * Endpoint: GET /setup/dictionary/payment_types
 */
export const PaymentTypeSchema = z
	.object({
		/** @type string — Payment type ID */
		id: z.string().nullable(),
		/** @type string — Payment type code */
		code: z.string().nullable(),
		/** @type string — Payment type category */
		type: z.string().nullable(),
		/** @type string — Payment type label */
		label: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface PaymentType extends z.infer<typeof PaymentTypeSchema> {}
