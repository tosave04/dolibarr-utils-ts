import { DolibarrApi } from "../DolibarrApi.class.js"
import type { SupplierProposal } from "../interfaces/SupplierProposal.interfaces.js"

export function supplierproposals(this: DolibarrApi): ReturnType<typeof supplierproposalsTypes> {
	const list = this.commonList<SupplierProposalsListParameters, SupplierProposal>("supplier_proposals")

	const create = this.commonCreate<SupplierProposal>("supplier_proposals")

	const deleteObject = this.commonDelete("supplier_proposals")

	const getById = this.commonGetById<{}, SupplierProposal>("supplier_proposals")

	const update = this.commonUpdate<SupplierProposal>("supplier_proposals")

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
	}
}

export type SupplierProposalsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function supplierproposalsTypes(this: DolibarrApi): {
	/**
	 * List supplier proposals
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter (example '1' or '1,2,3')
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<SupplierProposal[]>
	 */
	list: (parameters?: SupplierProposalsListParameters | undefined, init?: RequestInit) => Promise<SupplierProposal[]>

	/**
	 * Create supplier proposal object
	 * @param	Partial<SupplierProposal>	data	Request data
	 * @return	Promise<number>						ID of supplier proposal
	 */
	create: (data: Partial<SupplierProposal>, init?: RequestInit) => Promise<number>

	/**
	 * Delete supplier proposal
	 * @param	number	id	Supplier proposal ID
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
	 * Get properties of a supplier proposal object by id
	 * @param	number						id		ID of supplier proposal
	 * @return	Promise<SupplierProposal>			Supplier proposal object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<SupplierProposal>

	/**
	 * Update supplier proposal
	 * @param	number						id		ID of supplier proposal to update
	 * @param	Partial<SupplierProposal>	data	Data
	 * @return	Promise<SupplierProposal>
	 */
	update: (id: number, data: Partial<SupplierProposal>, init?: RequestInit) => Promise<SupplierProposal>
}
