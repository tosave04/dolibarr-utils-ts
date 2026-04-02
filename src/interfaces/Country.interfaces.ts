import { z } from "zod/v4"

/**
 * Schema for country (Ccountry object through _cleanObjectDatas).
 * Endpoint: GET /setup/dictionary/countries
 */
export const CountrySchema = z
	.object({
		/** @type int — Country ID (from rowid) */
		id: z.string().nullable(),
		/** @type string — Country code (e.g. "FR") */
		code: z.string().nullable(),
		/** @type string — ISO code (e.g. "FR") */
		code_iso: z.string().nullable(),
		/** @type string — Country label */
		label: z.string().nullable(),
		/** @type int — EEC member (1=yes, 0=no) */
		eec: z.string().nullable(),
		/** @type int — Active status (0 or 1) */
		active: z.string().nullable(),
		/** @type int — Favorite flag (1=yes, 0=no) */
		favorite: z.string().nullable(),
		/** @type string — Numeric country code (ISO 3166-1) */
		numeric_code: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Country extends z.infer<typeof CountrySchema> {}
