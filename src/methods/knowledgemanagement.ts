import { DolibarrApi } from "../DolibarrApi.class.js"
import type { KnowledgeRecord } from "../interfaces/KnowledgeRecord.interfaces.js"
import type { Category } from "../interfaces/Category.interfaces.js"

export function knowledgemanagement(this: DolibarrApi): ReturnType<typeof knowledgemanagementTypes> {
	const list = (parameters?: KnowledgeManagementListParameters, init?: RequestInit) =>
		this.get<KnowledgeRecord[]>("knowledgemanagement/knowledgerecords", parameters, init)

	const create = (data: Partial<KnowledgeRecord>, init?: RequestInit) =>
		this.post<number>("knowledgemanagement/knowledgerecords", data, init)

	const getById = (id: number, init?: RequestInit) =>
		this.get<KnowledgeRecord>(`knowledgemanagement/knowledgerecords/${id}`, undefined, init)

	const update = (id: number, data: Partial<KnowledgeRecord>, init?: RequestInit) =>
		this.put<KnowledgeRecord>(`knowledgemanagement/knowledgerecords/${id}`, data, init)

	const deleteObject = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`knowledgemanagement/knowledgerecords/${id}`, undefined, init)

	const getCategories = (id: number, parameters?: { sortfield?: string; sortorder?: "ASC" | "DESC"; limit?: number; page?: number }, init?: RequestInit) =>
		this.get<Category[]>(`knowledgemanagement/knowledgerecords/${id}/categories`, parameters, init)

	const validate = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<KnowledgeRecord>(`knowledgemanagement/knowledgerecords/${id}/validate`, data, init)

	const cancel = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<KnowledgeRecord>(`knowledgemanagement/knowledgerecords/${id}/cancel`, data, init)

	return { list, create, getById, update, delete: deleteObject, getCategories, validate, cancel }
}

export type KnowledgeManagementListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

export declare function knowledgemanagementTypes(this: DolibarrApi): {
	/**
	 * List knowledge records
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<KnowledgeRecord[]>
	 */
	list: (parameters?: KnowledgeManagementListParameters | undefined, init?: RequestInit) => Promise<KnowledgeRecord[]>

	/**
	 * Create knowledge record
	 * @param	Partial<KnowledgeRecord>	data	Request data
	 * @return	Promise<number>						ID of knowledge record
	 */
	create: (data: Partial<KnowledgeRecord>, init?: RequestInit) => Promise<number>

	/**
	 * Get knowledge record by ID
	 * @param	number	id	ID of knowledge record
	 * @return	Promise<KnowledgeRecord>
	 */
	getById: (id: number, init?: RequestInit) => Promise<KnowledgeRecord>

	/**
	 * Update knowledge record
	 * @param	number					id		ID of knowledge record
	 * @param	Partial<KnowledgeRecord>	data	Data
	 * @return	Promise<KnowledgeRecord>
	 */
	update: (id: number, data: Partial<KnowledgeRecord>, init?: RequestInit) => Promise<KnowledgeRecord>

	/**
	 * Delete knowledge record
	 * @param	number	id	ID of knowledge record
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Get categories of a knowledge record
	 * @param	number	id	ID of knowledge record
	 * @return	Promise<Category[]>
	 */
	getCategories: (id: number, parameters?: { sortfield?: string; sortorder?: "ASC" | "DESC"; limit?: number; page?: number } | undefined, init?: RequestInit) => Promise<Category[]>

	/**
	 * Validate a knowledge record
	 * @param	number	id				ID of knowledge record
	 * @param	number	data.notrigger	Do not execute triggers
	 * @return	Promise<KnowledgeRecord>
	 */
	validate: (id: number, data?: { notrigger?: number } | undefined, init?: RequestInit) => Promise<KnowledgeRecord>

	/**
	 * Cancel a knowledge record
	 * @param	number	id				ID of knowledge record
	 * @param	number	data.notrigger	Do not execute triggers
	 * @return	Promise<KnowledgeRecord>
	 */
	cancel: (id: number, data?: { notrigger?: number } | undefined, init?: RequestInit) => Promise<KnowledgeRecord>
}
