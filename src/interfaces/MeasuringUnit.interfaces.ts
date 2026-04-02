import { z } from "zod/v4"

/**
 * Schema for measuring unit (c_units dictionary).
 * Endpoint: GET /setup/dictionary/units
 */
export const MeasuringUnitSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Unit code */
		code: z.string().nullable(),
		/** @type string — Unit label */
		label: z.string().nullable(),
		/** @type string — Short label (abbreviation) */
		short_label: z.string().nullable(),
		/** @type string — Active status (0 or 1) */
		active: z.string().nullable(),
		/** @type string — Scale factor */
		scale: z.string().nullable(),
		/** @type string — Unit type (weight, size, surface, volume, time) */
		unit_type: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface MeasuringUnit extends z.infer<typeof MeasuringUnitSchema> {}
