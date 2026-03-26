import { DolibarrApi } from "../DolibarrApi.class.js"
import type { ZapierHook } from "../interfaces/ZapierHook.interfaces.js"

export function zapier(this: DolibarrApi): ReturnType<typeof zapierTypes> {
	const list = (parameters?: ZapierListParameters, init?: RequestInit) =>
		this.get<ZapierHook[]>("zapier/hooks", parameters, init)

	const getById = (id: number, init?: RequestInit) =>
		this.get<ZapierHook>(`zapier/hooks/${id}`, undefined, init)

	const create = (data: Partial<ZapierHook>, init?: RequestInit) =>
		this.post<{ id: number }>("zapier/hook", data, init)

	const deleteHook = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`zapier/hook/${id}`, undefined, init)

	const getModulesChoices = (init?: RequestInit) =>
		this.get<Record<string, string>>("zapier/getmoduleschoices", undefined, init)

	return { list, getById, create, delete: deleteHook, getModulesChoices }
}

export type ZapierListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
}

export declare function zapierTypes(this: DolibarrApi): {
	/**
	 * List zapier hooks
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @param	string	parameters.properties	Restrict returned properties (comma separated)
	 * @return	Promise<ZapierHook[]>
	 */
	list: (parameters?: ZapierListParameters, init?: RequestInit) => Promise<ZapierHook[]>

	/**
	 * Get zapier hook by ID
	 * @param	number	id	ID of zapier hook
	 * @return	Promise<ZapierHook>
	 */
	getById: (id: number, init?: RequestInit) => Promise<ZapierHook>

	/**
	 * Create a zapier hook
	 * @param	object	data	Zapier hook data (url required)
	 * @return	Promise<{ id: number }>	Created hook ID
	 */
	create: (data: Partial<ZapierHook>, init?: RequestInit) => Promise<{ id: number }>

	/**
	 * Delete a zapier hook
	 * @param	number	id	ID of zapier hook to delete
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get list of available module choices for zapier
	 * @return	Promise<Record<string, string>>	Object with module keys and labels as values
	 */
	getModulesChoices: (init?: RequestInit) => Promise<Record<string, string>>
}
