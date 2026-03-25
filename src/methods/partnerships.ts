import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Partnership } from "../interfaces/Partnership.interfaces.js"

export function partnerships(this: DolibarrApi): ReturnType<typeof partnershipsTypes> {
	const list = this.commonList<PartnershipsListParameters, Partnership>("partnerships")

	const create = this.commonCreate<Partnership>("partnerships")

	const getById = this.commonGetById<{}, Partnership>("partnerships")

	const update = this.commonUpdate<Partnership>("partnerships")

	const deleteObject = this.commonDelete("partnerships")

	return { list, create, getById, update, delete: deleteObject }
}

export type PartnershipsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

export declare function partnershipsTypes(this: DolibarrApi): {
	/**
	 * List partnerships
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<Partnership[]>
	 */
	list: (parameters?: PartnershipsListParameters | undefined, init?: RequestInit) => Promise<Partnership[]>

	/**
	 * Create partnership object
	 * @param	Partial<Partnership>	data	Request data
	 * @return	Promise<number>					ID of partnership
	 */
	create: (data: Partial<Partnership>, init?: RequestInit) => Promise<number>

	/**
	 * Get partnership by ID
	 * @param	number	id	ID of partnership
	 * @return	Promise<Partnership>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Partnership>

	/**
	 * Update partnership
	 * @param	number				id		ID of partnership to update
	 * @param	Partial<Partnership>	data	Data
	 * @return	Promise<Partnership>
	 */
	update: (id: number, data: Partial<Partnership>, init?: RequestInit) => Promise<Partnership>

	/**
	 * Delete partnership
	 * @param	number	id	ID of partnership to delete
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>
}
