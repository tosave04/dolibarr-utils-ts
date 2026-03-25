import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Mo } from "../interfaces/Mo.interfaces.js"

export function mos(this: DolibarrApi): ReturnType<typeof mosTypes> {
	const list = this.commonList<MosListParameters, Mo>("mos")

	const create = this.commonCreate<Mo>("mos")

	const deleteObject = this.commonDelete("mos")

	const getById = this.commonGetById<{}, Mo>("mos")

	const update = this.commonUpdate<Mo>("mos")

	const produceAndConsumeAll = (
		id: number,
		data?: MoProduceAndConsumeData,
		init?: RequestInit
	) => this.post<number>(`mos/${id}/produceandconsumeall`, data, init)

	const produceAndConsume = (
		id: number,
		data?: MoProduceAndConsumeData,
		init?: RequestInit
	) => this.post<number>(`mos/${id}/produceandconsume`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		produceAndConsumeAll,
		produceAndConsume,
	}
}

export type MosListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export type MoProduceAndConsumeData = {
	inventorylabel?: string
	inventorycode?: string
	autoclose?: number
	arraytoconsume?: { objectid: number; qty: number; fk_warehouse?: number }[]
	arraytoproduce?: { objectid: number; qty: number; fk_warehouse?: number }[]
}

export declare function mosTypes(this: DolibarrApi): {
	/**
	 * List MOs (Manufacturing Orders)
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Mo[]>
	 */
	list: (parameters?: MosListParameters | undefined, init?: RequestInit) => Promise<Mo[]>

	/**
	 * Create MO object
	 * @param	Partial<Mo>	data	Request data
	 * @return	Promise<number>		ID of MO
	 */
	create: (data: Partial<Mo>, init?: RequestInit) => Promise<number>

	/**
	 * Delete MO
	 * @param	number	id	MO ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get properties of a MO object by id
	 * @param	number	id		ID of MO
	 * @return	Promise<Mo>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Mo>

	/**
	 * Update MO
	 * @param	number			id		ID of MO to update
	 * @param	Partial<Mo>		data	Data
	 * @return	Promise<Mo>
	 */
	update: (id: number, data: Partial<Mo>, init?: RequestInit) => Promise<Mo>

	/**
	 * Produce and consume all lines of a MO
	 * @param	number	id						ID of MO
	 * @param	string	data.inventorylabel		Inventory label
	 * @param	string	data.inventorycode		Inventory code
	 * @param	number	data.autoclose			Auto close (0 or 1)
	 * @param	array	data.arraytoconsume		Array of items to consume [{objectid, qty, fk_warehouse}]
	 * @param	array	data.arraytoproduce		Array of items to produce [{objectid, qty, fk_warehouse}]
	 * @return	Promise<number>
	 */
	produceAndConsumeAll: (id: number, data?: MoProduceAndConsumeData, init?: RequestInit) => Promise<number>

	/**
	 * Produce and consume existing MoLines of a MO
	 * @param	number	id						ID of MO
	 * @param	string	data.inventorylabel		Inventory label
	 * @param	string	data.inventorycode		Inventory code
	 * @param	number	data.autoclose			Auto close (0 or 1)
	 * @param	array	data.arraytoconsume		Array of items to consume [{objectid, qty, fk_warehouse}]
	 * @param	array	data.arraytoproduce		Array of items to produce [{objectid, qty, fk_warehouse}]
	 * @return	Promise<number>
	 */
	produceAndConsume: (id: number, data?: MoProduceAndConsumeData, init?: RequestInit) => Promise<number>
}
