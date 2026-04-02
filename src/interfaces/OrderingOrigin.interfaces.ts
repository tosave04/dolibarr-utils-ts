import { z } from "zod/v4"

/**
 * Schema for ordering origin (c_input_reason dictionary).
 * Endpoint: GET /setup/dictionary/ordering_origins
 */
export const OrderingOriginSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Origin code */
		code: z.string().nullable(),
		/** @type string — Origin label */
		label: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface OrderingOrigin extends z.infer<typeof OrderingOriginSchema> {}
