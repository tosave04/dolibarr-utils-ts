import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Reception } from "../interfaces/Reception.interfaces.js"

export function receptions(this: DolibarrApi): ReturnType<typeof receptionsTypes> {
	const list = this.commonList<ReceptionsListParameters, Reception>("receptions")

	const create = this.commonCreate<Reception>("receptions")

	const deleteObject = this.commonDelete("receptions")

	const getById = this.commonGetById<{}, Reception>("receptions")

	const update = this.commonUpdate<Reception>("receptions")

	const deleteLine = this.commonDeleteLine("receptions")

	const validate = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<Reception>(`receptions/${id}/validate`, data, init)

	const close = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<Reception>(`receptions/${id}/close`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		deleteLine,
		validate,
		close,
	}
}

export type ReceptionsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function receptionsTypes(this: DolibarrApi): {
	/**
	 * List receptions
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter (example '1' or '1,2,3')
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Reception[]>
	 */
	list: (parameters?: ReceptionsListParameters | undefined, init?: RequestInit) => Promise<Reception[]>

	/**
	 * Create reception object
	 * @param	Partial<Reception>	data	Request data
	 * @return	Promise<number>				ID of reception
	 */
	create: (data: Partial<Reception>, init?: RequestInit) => Promise<number>

	/**
	 * Delete reception
	 * @param	number	id	Reception ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get properties of a reception object by id
	 * @param	number	id		ID of reception
	 * @return	Promise<Reception>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Reception>

	/**
	 * Update reception
	 * @param	number				id		ID of reception to update
	 * @param	Partial<Reception>	data	Data
	 * @return	Promise<Reception>
	 */
	update: (id: number, data: Partial<Reception>, init?: RequestInit) => Promise<Reception>

	/**
	 * Delete a line of a reception
	 * @param	number	id		ID of reception
	 * @param	number	lineid	ID of line
	 * @return	Promise<number>
	 */
	deleteLine: (id: number, lineid: number, init?: RequestInit) => Promise<number>

	/**
	 * Validate a reception
	 * @param	number	id					ID of reception
	 * @param	number	data.notrigger		1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<Reception>
	 */
	validate: (id: number, data?: { notrigger?: number }, init?: RequestInit) => Promise<Reception>

	/**
	 * Close a reception (Classify as "Delivered")
	 * @param	number	id					ID of reception
	 * @param	number	data.notrigger		1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<Reception>
	 */
	close: (id: number, data?: { notrigger?: number }, init?: RequestInit) => Promise<Reception>
}
