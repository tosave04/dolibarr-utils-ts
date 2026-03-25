import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Contract } from "../interfaces/Contract.interfaces.js"
import type { Line } from "../interfaces/Line.interfaces.js"

export function contracts(this: DolibarrApi): ReturnType<typeof contractsTypes> {
	const list = this.commonList<ContractsListParameters, Contract>("contracts")

	const create = this.commonCreate<Contract>("contracts")

	const deleteObject = this.commonDelete("contracts")

	const getById = this.commonGetById<{}, Contract>("contracts")

	const update = this.commonUpdate<Contract>("contracts")

	const getLines = (
		id: number,
		parameters?: ContractLinesListParameters,
		init?: RequestInit
	) => this.get<Line[]>(`contracts/${id}/lines`, parameters, init)

	const addLine = this.commonAddLine("contracts")

	const updateLine = this.commonUpdateLine<Contract | boolean>("contracts")

	const deleteLine = this.commonDeleteLine("contracts")

	const activateLine = (
		id: number,
		lineid: number,
		data: { datestart: string; dateend?: string; comment?: string },
		init?: RequestInit
	) => this.put<Contract>(`contracts/${id}/lines/${lineid}/activate`, data, init)

	const unactivateLine = (
		id: number,
		lineid: number,
		data: { datestart: string; comment?: string },
		init?: RequestInit
	) => this.put<Contract>(`contracts/${id}/lines/${lineid}/unactivate`, data, init)

	const validate = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`contracts/${id}/validate`, data, init)

	const close = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`contracts/${id}/close`, data, init)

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
		activateLine,
		unactivateLine,
		validate,
		close,
	}
}

export type ContractsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	sqlfilters?: string
	properties?: string
}

export type ContractLinesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
}

export declare function contractsTypes(this: DolibarrApi): {
	/**
	 * List contracts
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter contracts of (example '1' or '1,2,3') {@pattern /^[0-9,]*$/i}
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma. Syntax example "(t.ref:like:'SO-%') and (t.date_creation:<:'20160101')"
	 * @param	string	parameters.properties		Restrict the data returned to these properties. Ignored if empty. Comma separated list of properties names
	 * @return	Promise<Contract[]>					Array of contract objects
	 */
	list: (parameters?: ContractsListParameters | undefined, init?: RequestInit) => Promise<Contract[]>

	/**
	 * Create contract object
	 * @param	Partial<Contract>	data	Request data
	 * @return	Promise<number>				ID of contract
	 */
	create: (data: Partial<Contract>, init?: RequestInit) => Promise<number>

	/**
	 * Delete contract
	 * @param	number	id	Contract ID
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
	 * Get properties of a contract object by id
	 * @param	number				id		ID of contract
	 * @return	Promise<Contract>			Contract object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Contract>

	/**
	 * Update contract general fields (won't touch lines of contract)
	 * @param	number				id		Id of contract to update
	 * @param	Partial<Contract>	data	Data
	 * @return	Promise<Contract>
	 */
	update: (id: number, data: Partial<Contract>, init?: RequestInit) => Promise<Contract>

	/**
	 * Get lines of a contract
	 * @param	number	id						Id of contract
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @param	string	parameters.properties	Restrict returned properties
	 * @return	Promise<Line[]>
	 */
	getLines: (id: number, parameters?: ContractLinesListParameters, init?: RequestInit) => Promise<Line[]>

	/**
	 * Add a line to given contract
	 * @param	number			id		Id of contract to update
	 * @param	Partial<Line>	data	Contract line data
	 * @return	Promise<number>
	 */
	addLine: (id: number, data: Partial<Line>, init?: RequestInit) => Promise<number>

	/**
	 * Update a line to given contract
	 * @param	number			id		Id of contract to update
	 * @param	number			lineid	Id of line to update
	 * @param	Partial<Line>	data	Contract line data
	 * @return	Promise<Contract | boolean>
	 */
	updateLine: (id: number, lineid: number, data: Partial<Line>, init?: RequestInit) => Promise<Contract | boolean>

	/**
	 * Delete a line to given contract
	 * @param	number	id		Id of contract to update
	 * @param	number	lineid	Id of line to delete
	 * @return	Promise<number>
	 */
	deleteLine: (id: number, lineid: number, init?: RequestInit) => Promise<number>

	/**
	 * Activate a service line of a given contract
	 * @param	number	id				Id of contract
	 * @param	number	lineid			Id of line to activate
	 * @param	string	data.datestart	Date start (timestamp)
	 * @param	string	data.dateend	Date end (timestamp)
	 * @param	string	data.comment	Comment
	 * @return	Promise<Contract>
	 */
	activateLine: (
		id: number,
		lineid: number,
		data: { datestart: string; dateend?: string; comment?: string },
		init?: RequestInit
	) => Promise<Contract>

	/**
	 * Unactivate a service line of a given contract
	 * @param	number	id				Id of contract
	 * @param	number	lineid			Id of line to unactivate
	 * @param	string	data.datestart	Date start (timestamp)
	 * @param	string	data.comment	Comment
	 * @return	Promise<Contract>
	 */
	unactivateLine: (
		id: number,
		lineid: number,
		data: { datestart: string; comment?: string },
		init?: RequestInit
	) => Promise<Contract>

	/**
	 * Validate a contract
	 * @param	number	id				Contract ID
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	validate: (
		id: number,
		data?: { notrigger?: number },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Close all services of a contract
	 * @param	number	id				Contract ID
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	close: (
		id: number,
		data?: { notrigger?: number },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>
}
