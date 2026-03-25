import { DolibarrApi } from "../DolibarrApi.class.js"
import type { MultiCurrency, MultiCurrencyRate } from "../interfaces/MultiCurrency.interfaces.js"

export function multicurrencies(this: DolibarrApi): ReturnType<typeof multicurrenciesTypes> {
	const list = this.commonList<MultiCurrenciesListParameters, MultiCurrency>("multicurrencies")

	const create = this.commonCreate<MultiCurrency>("multicurrencies")

	const deleteObject = this.commonDelete("multicurrencies")

	const getById = this.commonGetById<{}, MultiCurrency>("multicurrencies")

	const update = this.commonUpdate<MultiCurrency>("multicurrencies")

	const getByCode = (code: string, init?: RequestInit) =>
		this.get<MultiCurrency>(`multicurrencies/bycode/${code}`, undefined, init)

	const getRates = (id: number, init?: RequestInit) =>
		this.get<MultiCurrencyRate[]>(`multicurrencies/${id}/rates`, undefined, init)

	const updateRate = (id: number, data: { rate: number }, init?: RequestInit) =>
		this.put<MultiCurrency>(`multicurrencies/${id}/rates`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getByCode,
		getRates,
		updateRate,
	}
}

export type MultiCurrenciesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
}

export declare function multicurrenciesTypes(this: DolibarrApi): {
	/**
	 * List currencies
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties	Restrict the data returned to these properties
	 * @return	Promise<MultiCurrency[]>
	 */
	list: (parameters?: MultiCurrenciesListParameters | undefined, init?: RequestInit) => Promise<MultiCurrency[]>

	/**
	 * Create currency object
	 * @param	Partial<MultiCurrency>	data	Request data (code, name, rate)
	 * @return	Promise<number>					ID of currency
	 */
	create: (data: Partial<MultiCurrency>, init?: RequestInit) => Promise<number>

	/**
	 * Delete currency
	 * @param	number	id	Currency ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get properties of a currency object by id
	 * @param	number	id		ID of currency
	 * @return	Promise<MultiCurrency>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<MultiCurrency>

	/**
	 * Update currency
	 * @param	number					id		ID of currency to update
	 * @param	Partial<MultiCurrency>	data	Data
	 * @return	Promise<MultiCurrency>
	 */
	update: (id: number, data: Partial<MultiCurrency>, init?: RequestInit) => Promise<MultiCurrency>

	/**
	 * Get properties of a currency object by code
	 * @param	string	code	Code of currency (ex: EUR)
	 * @return	Promise<MultiCurrency>
	 */
	getByCode: (code: string, init?: RequestInit) => Promise<MultiCurrency>

	/**
	 * List currency rates
	 * @param	number	id	ID of currency
	 * @return	Promise<MultiCurrencyRate[]>
	 */
	getRates: (id: number, init?: RequestInit) => Promise<MultiCurrencyRate[]>

	/**
	 * Update currency rate
	 * @param	number	id			ID of currency
	 * @param	number	data.rate	New rate value
	 * @return	Promise<MultiCurrency>
	 */
	updateRate: (id: number, data: { rate: number }, init?: RequestInit) => Promise<MultiCurrency>
}
