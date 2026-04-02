import { z } from "zod/v4"

/**
 * Schema for ordering method (c_input_method dictionary).
 * Endpoint: GET /setup/dictionary/ordering_methods
 */
export const OrderingMethodSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Method code */
		code: z.string().nullable(),
		/** @type string — Method label */
		label: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface OrderingMethod extends z.infer<typeof OrderingMethodSchema> {}
