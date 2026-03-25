import { z } from "zod"

export const MultiCurrencySchema = z
	.object({
		id: z.any(),
		code: z.any(),
		name: z.any(),
		rate: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface MultiCurrency extends z.infer<typeof MultiCurrencySchema> {}

export const MultiCurrencyRateSchema = z
	.object({
		id: z.any(),
		rate: z.any(),
		date_sync: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface MultiCurrencyRate extends z.infer<typeof MultiCurrencyRateSchema> {}
