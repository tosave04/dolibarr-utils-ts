import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Intervention, InterventionLine } from "../interfaces/Intervention.interfaces.js"

export function interventions(this: DolibarrApi): ReturnType<typeof interventionsTypes> {
	const list = this.commonList<InterventionsListParameters, Intervention>("interventions")

	const create = this.commonCreate<Intervention>("interventions")

	const deleteObject = this.commonDelete("interventions")

	const getById = (id: number, parameters?: { contact_list?: number }, init?: RequestInit) =>
		this.get<Intervention>(`interventions/${id}`, parameters, init)

	const getByRef = (ref: string, parameters?: { contact_list?: number }, init?: RequestInit) =>
		this.get<Intervention>(`interventions/ref/${ref}`, parameters, init)

	const getByRefExt = (ref_ext: string, parameters?: { contact_list?: number }, init?: RequestInit) =>
		this.get<Intervention>(`interventions/ref_ext/${ref_ext}`, parameters, init)

	const update = this.commonUpdate<Intervention>("interventions")

	const addLine = (
		id: number,
		data: { description: string; date: string; duration: number },
		init?: RequestInit
	) => this.post<number>(`interventions/${id}/lines`, data, init)

	const validate = this.commonValidate<Intervention>("interventions")

	const close = (id: number, init?: RequestInit) =>
		this.post<Intervention>(`interventions/${id}/close`, undefined, init)

	const reopen = (id: number, init?: RequestInit) =>
		this.post<Intervention>(`interventions/${id}/reopen`, undefined, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		getByRef,
		getByRefExt,
		update,
		addLine,
		validate,
		close,
		reopen,
	}
}

export type InterventionsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	contact_type?: string
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function interventionsTypes(this: DolibarrApi): {
	/**
	 * List interventions
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter (example '1' or '1,2,3')
	 * @param	string	parameters.contact_type		Contact type (BILLING, SHIPPING, CUSTOMER)
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Intervention[]>
	 */
	list: (parameters?: InterventionsListParameters | undefined, init?: RequestInit) => Promise<Intervention[]>

	/**
	 * Create intervention object
	 * @param	Partial<Intervention>	data	Request data
	 * @return	Promise<number>					ID of intervention
	 */
	create: (data: Partial<Intervention>, init?: RequestInit) => Promise<number>

	/**
	 * Delete intervention
	 * @param	number	id	Intervention ID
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
	 * Get properties of an intervention object by id
	 * @param	number					id						ID of intervention
	 * @param	number					parameters.contact_list	0=Returns array contains all properties, 1=Return array contains just id
	 * @return	Promise<Intervention>								Intervention object
	 */
	getById: (id: number, parameters?: { contact_list?: number }, init?: RequestInit) => Promise<Intervention>

	/**
	 * Get properties of an intervention object by ref
	 * @param	string					ref						Ref of intervention
	 * @param	number					parameters.contact_list	0=Returns array contains all properties, 1=Return array contains just id
	 * @return	Promise<Intervention>								Intervention object
	 */
	getByRef: (ref: string, parameters?: { contact_list?: number }, init?: RequestInit) => Promise<Intervention>

	/**
	 * Get properties of an intervention object by ref_ext
	 * @param	string					ref_ext					External ref of intervention
	 * @param	number					parameters.contact_list	0=Returns array contains all properties, 1=Return array contains just id
	 * @return	Promise<Intervention>								Intervention object
	 */
	getByRefExt: (ref_ext: string, parameters?: { contact_list?: number }, init?: RequestInit) => Promise<Intervention>

	/**
	 * Update intervention
	 * @param	number					id		ID of intervention to update
	 * @param	Partial<Intervention>	data	Data
	 * @return	Promise<Intervention>
	 */
	update: (id: number, data: Partial<Intervention>, init?: RequestInit) => Promise<Intervention>

	/**
	 * Add a line to an intervention
	 * @param	number	id					ID of intervention
	 * @param	string	data.description	Description of the line
	 * @param	string	data.date			Date of the line
	 * @param	number	data.duration		Duration in seconds
	 * @return	Promise<number>				ID of created line
	 */
	addLine: (
		id: number,
		data: { description: string; date: string; duration: number },
		init?: RequestInit
	) => Promise<number>

	/**
	 * Validate an intervention
	 * @param	number	id				ID of intervention
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<Intervention>
	 */
	validate: (id: number, data?: { notrigger?: number }, init?: RequestInit) => Promise<Intervention>

	/**
	 * Close an intervention
	 * @param	number	id	ID of intervention
	 * @return	Promise<Intervention>
	 */
	close: (id: number, init?: RequestInit) => Promise<Intervention>

	/**
	 * Reopen an intervention
	 * @param	number	id	ID of intervention
	 * @return	Promise<Intervention>
	 */
	reopen: (id: number, init?: RequestInit) => Promise<Intervention>
}
