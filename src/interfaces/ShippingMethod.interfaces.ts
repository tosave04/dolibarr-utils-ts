import { z } from "zod/v4"

/**
 * Schema for shipping method (c_shipment_mode dictionary).
 * Endpoint: GET /setup/dictionary/shipping_methods
 */
export const ShippingMethodSchema = z
	.object({
		/** @type string — Method ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Method code */
		code: z.string().nullable(),
		/** @type string — Method label */
		label: z.string().nullable(),
		/** @type string — Description */
		description: z.string().nullable(),
		/** @type string — Tracking URL template */
		tracking: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ShippingMethod extends z.infer<typeof ShippingMethodSchema> {}
