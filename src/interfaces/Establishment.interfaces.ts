import { z } from "zod/v4"

/**
 * Schema for establishment (Establishment object through _cleanObjectDatas).
 * Endpoint: GET /setup/establishments, GET /setup/establishments/{id}
 */
export const EstablishmentSchema = z
	.object({
		/** @type int — Establishment ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Reference (same as rowid for list) */
		ref: z.string().nullable(),
		/** @type string — Establishment label */
		label: z.string().nullable(),
		/** @type string — Address */
		address: z.string().nullable(),
		/** @type string — Zip/postal code */
		zip: z.string().nullable(),
		/** @type string — Town/city */
		town: z.string().nullable(),
		/** @type int — Status (0=draft, 1=open, 2=closed) */
		status: z.string().nullable(),
		/** @type int — Entity ID (single get only) */
		entity: z.string().nullable(),
		/** @type int — Country ID (single get only) */
		country_id: z.string().nullable(),
		/** @type string — Country code (single get only) */
		country_code: z.string().nullable(),
		/** @type string — Country name (single get only) */
		country: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Establishment extends z.infer<typeof EstablishmentSchema> {}
