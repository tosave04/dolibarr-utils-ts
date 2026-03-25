import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Workstation } from "../interfaces/Workstation.interfaces.js"

export function workstations(this: DolibarrApi): ReturnType<typeof workstationsTypes> {
	const list = this.commonList<WorkstationsListParameters, Workstation>("workstations")

	const getById = this.commonGetById<{}, Workstation>("workstations")

	const getByRef = this.commonGetByRef<{}, Workstation>("workstations")

	return { list, getById, getByRef }
}

export type WorkstationsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

export declare function workstationsTypes(this: DolibarrApi): {
	/**
	 * List workstations
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<Workstation[]>
	 */
	list: (parameters?: WorkstationsListParameters | undefined, init?: RequestInit) => Promise<Workstation[]>

	/**
	 * Get workstation by ID
	 * @param	number	id	ID of workstation
	 * @return	Promise<Workstation>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Workstation>

	/**
	 * Get workstation by ref
	 * @param	string	ref	Ref of workstation
	 * @return	Promise<Workstation>
	 */
	getByRef: (ref: string, parameters?: {} | undefined, init?: RequestInit) => Promise<Workstation>
}
