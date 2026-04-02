import { z } from "zod/v4"

/**
 * Schema for delivery time / availability dictionary (c_availability).
 * Endpoint: GET /setup/dictionary/availability
 */
export const DeliveryTimeSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Availability code */
		code: z.string().nullable(),
		/** @type string — Label */
		label: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface DeliveryTime extends z.infer<typeof DeliveryTimeSchema> {}
