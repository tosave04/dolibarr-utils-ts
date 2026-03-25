import { DolibarrApi } from "../DolibarrApi.class.js"
import type { ObjectLink } from "../interfaces/ObjectLink.interfaces.js"

export function objectlinks(this: DolibarrApi): ReturnType<typeof objectlinksTypes> {
	const getById = (id: number, init?: RequestInit) =>
		this.get<ObjectLink>(`objectlinks/${id}`, undefined, init)

	const getByValues = (parameters: ObjectLinksGetByValuesParameters, init?: RequestInit) =>
		this.get<ObjectLink[]>("objectlinks", parameters, init)

	const create = (data: ObjectLinksCreateData, init?: RequestInit) =>
		this.post<number>("objectlinks", data, init)

	const deleteById = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`objectlinks/${id}`, undefined, init)

	const deleteByValues = (parameters: ObjectLinksDeleteByValuesParameters, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>("objectlinks", parameters, init)

	return { getById, getByValues, create, deleteById, deleteByValues }
}

export type ObjectLinksGetByValuesParameters = {
	fk_source?: number
	sourcetype?: string
	fk_target?: number
	targettype?: string
	relationtype?: string
}

export type ObjectLinksCreateData = {
	fk_source: number
	sourcetype: string
	fk_target: number
	targettype: string
}

export type ObjectLinksDeleteByValuesParameters = {
	fk_source: number
	sourcetype: string
	fk_target: number
	targettype: string
	notrigger?: number
}

export declare function objectlinksTypes(this: DolibarrApi): {
	/**
	 * Get object link by ID
	 * @param	number	id	ID of object link
	 * @return	Promise<ObjectLink>
	 */
	getById: (id: number, init?: RequestInit) => Promise<ObjectLink>

	/**
	 * Get object links by values
	 * @param	number	parameters.fk_source		Source object ID
	 * @param	string	parameters.sourcetype		Source object type
	 * @param	number	parameters.fk_target		Target object ID
	 * @param	string	parameters.targettype		Target object type
	 * @param	string	parameters.relationtype		Relation type
	 * @return	Promise<ObjectLink[]>
	 */
	getByValues: (parameters: ObjectLinksGetByValuesParameters, init?: RequestInit) => Promise<ObjectLink[]>

	/**
	 * Create object link
	 * @param	number	data.fk_source		Source object ID
	 * @param	string	data.sourcetype		Source object type
	 * @param	number	data.fk_target		Target object ID
	 * @param	string	data.targettype		Target object type
	 * @return	Promise<number>				ID of object link
	 */
	create: (data: ObjectLinksCreateData, init?: RequestInit) => Promise<number>

	/**
	 * Delete object link by ID
	 * @param	number	id	ID of object link
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteById: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Delete object link by values
	 * @param	number	parameters.fk_source	Source object ID
	 * @param	string	parameters.sourcetype	Source object type
	 * @param	number	parameters.fk_target	Target object ID
	 * @param	string	parameters.targettype	Target object type
	 * @param	number	parameters.notrigger	Do not execute triggers
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteByValues: (parameters: ObjectLinksDeleteByValuesParameters, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>
}
