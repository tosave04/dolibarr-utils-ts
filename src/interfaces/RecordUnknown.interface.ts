import { z } from "zod/v4"

/**
 * Schema for generic unknown record (placeholder type).
 * Used as alias for types whose schema is not yet implemented.
 */
export const RecordUnknownSchema = z
	.object({
		/** @type string — Object ID */
		id: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface RecordUnknown extends z.infer<typeof RecordUnknownSchema> {}
