import { z } from "zod/v4"

/**
 * Schema for state/province (Cstate object through _cleanObjectDatas).
 * Endpoint: GET /setup/dictionary/regions_and_states
 */
export const StateProvinceSchema = z
	.object({
		/** @type int — State ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Department/state code */
		code_departement: z.string().nullable(),
		/** @type string — Code (same as code_departement) */
		code: z.string().nullable(),
		/** @type string — State name (French alias) */
		nom: z.string().nullable(),
		/** @type string — State name */
		name: z.string().nullable(),
		/** @type int — Active status (0 or 1) */
		active: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface StateProvince extends z.infer<typeof StateProvinceSchema> {}
