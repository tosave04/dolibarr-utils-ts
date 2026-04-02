import { z } from "zod/v4"

/**
 * Schema for civility dictionary (c_civility).
 * Endpoint: GET /setup/dictionary/civilities
 */
export const CivilitySchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Civility code (e.g. 'MR', 'MME', 'MLE') */
		code: z.string().nullable(),
		/** @type string — Translated label */
		label: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Civility extends z.infer<typeof CivilitySchema> {}
