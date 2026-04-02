import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr CurrencyRate sub-objects (CurrencyRate class).
 *
 * Standalone schema — the API `_cleanObjectDatasRate()` strips everything
 * except `id`, `rate`, and `date_sync`.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/multicurrency/class/multicurrency.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/multicurrency/class/api_multicurrencies.class.php
 */
export const MultiCurrencyRateSchema = z
	.object({
		/** @type int — Rate row ID */
		id: z.number().nullable(),
		/** @type float — Exchange rate value */
		rate: numstr.nullable(),
		/** @type int|string — Synchronization date */
		date_sync: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface MultiCurrencyRate extends z.infer<typeof MultiCurrencyRateSchema> {}

/**
 * Schema for Dolibarr MultiCurrency objects (MultiCurrency class).
 *
 * Standalone schema — does NOT extend CommonObject because `_cleanObjectDatas()`
 * in `api_multicurrencies.class.php` strips ALL fields except `id`, `code`,
 * `name`, and `rate` (a cleaned CurrencyRate sub-object).
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/multicurrency/class/multicurrency.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/multicurrency/class/api_multicurrencies.class.php
 */
export const MultiCurrencySchema = z
	.object({
		/** @type int — Currency row ID */
		id: z.number().nullable(),
		/** @type string — ISO currency code (e.g. 'EUR', 'USD') */
		code: z.string().nullable(),
		/** @type string — Currency name/label */
		name: z.string().nullable(),
		/** @type CurrencyRate — Current exchange rate (cleaned sub-object with id, rate, date_sync) */
		rate: MultiCurrencyRateSchema.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface MultiCurrency extends z.infer<typeof MultiCurrencySchema> {}
