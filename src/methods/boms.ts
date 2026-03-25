import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Bom, BomLine } from "../interfaces/Bom.interfaces.js"

export function boms(this: DolibarrApi): ReturnType<typeof bomsTypes> {
	const list = this.commonList<BomsListParameters, Bom>("boms")

	const create = this.commonCreate<Bom>("boms")

	const deleteObject = this.commonDelete("boms")

	const getById = this.commonGetById<{}, Bom>("boms")

	const update = this.commonUpdate<Bom>("boms")

	const getLines = this.commonGetLines("boms")

	const addLine = (id: number, data: Partial<BomLine>, init?: RequestInit) =>
		this.post<number>(`boms/${id}/lines`, data, init)

	const updateLine = this.commonUpdateLine<BomLine>("boms")

	const deleteLine = this.commonDeleteLine("boms")

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getLines,
		addLine,
		updateLine,
		deleteLine,
	}
}

export type BomsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function bomsTypes(this: DolibarrApi): {
	/**
	 * List BOMs
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Bom[]>
	 */
	list: (parameters?: BomsListParameters | undefined, init?: RequestInit) => Promise<Bom[]>

	/**
	 * Create BOM object
	 * @param	Partial<Bom>	data	Request data
	 * @return	Promise<number>			ID of BOM
	 */
	create: (data: Partial<Bom>, init?: RequestInit) => Promise<number>

	/**
	 * Delete BOM
	 * @param	number	id	BOM ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get properties of a BOM object by id
	 * @param	number	id		ID of BOM
	 * @return	Promise<Bom>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Bom>

	/**
	 * Update BOM
	 * @param	number			id		ID of BOM to update
	 * @param	Partial<Bom>	data	Data
	 * @return	Promise<Bom>
	 */
	update: (id: number, data: Partial<Bom>, init?: RequestInit) => Promise<Bom>

	/**
	 * Get lines of a BOM
	 * @param	number	id	ID of BOM
	 * @return	Promise<import("../interfaces/Line.interfaces.js").Line[]>
	 */
	getLines: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<import("../interfaces/Line.interfaces.js").Line[]>

	/**
	 * Add a line to a BOM
	 * @param	number				id		ID of BOM
	 * @param	Partial<BomLine>	data	Line data (fk_product, qty, qty_frozen, disable_stock_change, efficiency, position, fk_bom_child, import_key, fk_unit, fk_default_workstation, array_options)
	 * @return	Promise<number>				ID of line
	 */
	addLine: (id: number, data: Partial<BomLine>, init?: RequestInit) => Promise<number>

	/**
	 * Update a line of a BOM
	 * @param	number				id			ID of BOM
	 * @param	number				lineid		ID of line
	 * @param	Partial<BomLine>	data		Line data
	 * @return	Promise<BomLine>
	 */
	updateLine: (id: number, lineid: number, data: Partial<import("../interfaces/Line.interfaces.js").Line>, init?: RequestInit) => Promise<BomLine>

	/**
	 * Delete a line of a BOM
	 * @param	number	id		ID of BOM
	 * @param	number	lineid	ID of line
	 * @return	Promise<number>
	 */
	deleteLine: (id: number, lineid: number, init?: RequestInit) => Promise<number>
}
