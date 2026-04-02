import { z } from "zod/v4"

/**
 * Schema for staff range (c_effectif dictionary).
 * Endpoint: GET /setup/dictionary/staff
 */
export const StaffSchema = z
	.object({
		/** @type string — Staff range ID */
		id: z.string().nullable(),
		/** @type string — Staff range code */
		code: z.string().nullable(),
		/** @type string — Staff range label */
		libelle: z.string().nullable(),
		/** @type string — Active status (0 or 1) */
		active: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Staff extends z.infer<typeof StaffSchema> {}
