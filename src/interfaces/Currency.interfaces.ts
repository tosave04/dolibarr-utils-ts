import { z } from "zod/v4"

/**
 * Schema for currency (c_currencies dictionary).
 * Endpoint: GET /setup/dictionary/currencies
 */
export const CurrencySchema = z
	.object({
		/** @type string — ISO currency code (e.g. "EUR", "USD") */
		code_iso: z.string().nullable(),
		/** @type string — Currency label */
		label: z.string().nullable(),
		/** @type string|null — Unicode symbol */
		unicode: z.string().nullable(),
		/** @type string|null — Last sync date (multicurrency module) */
		date_sync: z.string().nullable(),
		/** @type string|null — Exchange rate (multicurrency module) */
		rate: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Currency extends z.infer<typeof CurrencySchema> {}
