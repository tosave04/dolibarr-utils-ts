import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Donation } from "../interfaces/Donation.interfaces.js"

export function donations(this: DolibarrApi): ReturnType<typeof donationsTypes> {
	const list = this.commonList<DonationsListParameters, Donation>("donations")

	const create = this.commonCreate<Donation>("donations")

	const deleteObject = this.commonDelete("donations")

	const getById = this.commonGetById<{}, Donation>("donations")

	const update = this.commonUpdate<Donation>("donations")

	const validate = (id: number, data?: { idwarehouse?: number; notrigger?: number }, init?: RequestInit) =>
		this.post<Donation>(`donations/${id}/validate`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		validate,
	}
}

export type DonationsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function donationsTypes(this: DolibarrApi): {
	/**
	 * List donations
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter (example '1' or '1,2,3')
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Donation[]>
	 */
	list: (parameters?: DonationsListParameters | undefined, init?: RequestInit) => Promise<Donation[]>

	/**
	 * Create donation object
	 * @param	Partial<Donation>	data	Request data
	 * @return	Promise<number>				ID of donation
	 */
	create: (data: Partial<Donation>, init?: RequestInit) => Promise<number>

	/**
	 * Delete donation
	 * @param	number	id	Donation ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (
		id: number,
		init?: RequestInit
	) => Promise<{
		success: {
			code: number
			message: string
		}
	}>

	/**
	 * Get properties of a donation object by id
	 * @param	number				id		ID of donation
	 * @return	Promise<Donation>			Donation object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Donation>

	/**
	 * Update donation
	 * @param	number				id		ID of donation to update
	 * @param	Partial<Donation>	data	Data
	 * @return	Promise<Donation>
	 */
	update: (id: number, data: Partial<Donation>, init?: RequestInit) => Promise<Donation>

	/**
	 * Validate a donation
	 * @param	number	id					ID of donation
	 * @param	number	data.idwarehouse	Warehouse ID
	 * @param	number	data.notrigger		1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<Donation>
	 */
	validate: (id: number, data?: { idwarehouse?: number; notrigger?: number }, init?: RequestInit) => Promise<Donation>
}
