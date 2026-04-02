import { z } from "zod/v4"

/**
 * Schema for town/zip (c_ziptown dictionary).
 * Endpoint: GET /setup/dictionary/towns
 */
export const TownSchema = z
	.object({
		/** @type string — Town ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Zip/postal code */
		zip: z.string().nullable(),
		/** @type string — Town name */
		town: z.string().nullable(),
		/** @type string — County ID (foreign key) */
		fk_county: z.string().nullable(),
		/** @type string — Country ID (foreign key) */
		fk_country: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Town extends z.infer<typeof TownSchema> {}
