import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Project } from "../interfaces/Project.interfaces.js"

export function projects(this: DolibarrApi): ReturnType<typeof projectsTypes> {
	const list = this.commonList<ProjectsListParameters, Project>("projects")

	const create = this.commonCreate<Project>("projects")

	const deleteObject = this.commonDelete("projects")

	const getById = this.commonGetById<{}, Project>("projects")

	const update = this.commonUpdate<Project>("projects")

	const getByRef = this.commonGetByRef<{}, Project>("projects")

	const getByRefExt = this.commonGetByRefExt<{}, Project>("projects")

	const getByMsgId = (email_msgid: string, init?: RequestInit) =>
		this.get<Project>(`projects/email_msgid/${email_msgid}`, undefined, init)

	const getTasks = (id: number, parameters?: { includetimespent?: 0 | 1 | 2 }, init?: RequestInit) =>
		this.get<unknown[]>(`projects/${id}/tasks`, parameters, init)

	const getRoles = (id: number, parameters?: { userid?: number }, init?: RequestInit) =>
		this.get<unknown[]>(`projects/${id}/roles`, parameters, init)

	const validate = (id: number, data?: { notrigger?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`projects/${id}/validate`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getByRef,
		getByRefExt,
		getByMsgId,
		getTasks,
		getRoles,
		validate,
	}
}

export type ProjectsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	category?: number
	sqlfilters?: string
	properties?: string
}

export declare function projectsTypes(this: DolibarrApi): {
	/**
	 * List projects
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter projects of (example '1' or '1,2,3') {@pattern /^[0-9,]*$/i}
	 * @param	number	parameters.category			Use this param to filter list by category
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma. Syntax example "(t.ref:like:'SO-%') and (t.date_creation:<:'20160101')"
	 * @param	string	parameters.properties		Restrict the data returned to these properties. Ignored if empty. Comma separated list of properties names
	 * @return	Promise<Project[]>					Array of project objects
	 */
	list: (parameters?: ProjectsListParameters | undefined, init?: RequestInit) => Promise<Project[]>

	/**
	 * Create project object
	 * @param	Partial<Project>	data	Request data
	 * @return	Promise<number>				ID of project
	 */
	create: (data: Partial<Project>, init?: RequestInit) => Promise<number>

	/**
	 * Delete project
	 * @param	number	id	Project ID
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
	 * Get properties of a project object by id
	 * @param	number				id		ID of project
	 * @return	Promise<Project>			Project object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Project>

	/**
	 * Update project general fields (won't touch lines of project)
	 * @param	number				id		Id of project to update
	 * @param	Partial<Project>	data	Data
	 * @return	Promise<Project>
	 */
	update: (id: number, data: Partial<Project>, init?: RequestInit) => Promise<Project>

	/**
	 * Get properties of a project object by ref
	 * @param	string				ref		Ref of project
	 * @return	Promise<Project>			Project object
	 */
	getByRef: (ref: string, parameters?: {} | undefined, init?: RequestInit) => Promise<Project>

	/**
	 * Get properties of a project object by ref_ext
	 * @param	string				ref_ext		External reference of project
	 * @return	Promise<Project>				Project object
	 */
	getByRefExt: (ref_ext: string, parameters?: {} | undefined, init?: RequestInit) => Promise<Project>

	/**
	 * Get properties of a project object by email msgid
	 * @param	string				email_msgid		Email msgid of project
	 * @return	Promise<Project>					Project object
	 */
	getByMsgId: (email_msgid: string, init?: RequestInit) => Promise<Project>

	/**
	 * Get tasks of a project
	 * @param	number	id						Id of project
	 * @param	number	parameters.includetimespent	0=Return only list of tasks. 1=Include a summary of time spent, 2=Include details of time spent lines
	 * @return	Promise<unknown[]>				Array of task objects
	 */
	getTasks: (id: number, parameters?: { includetimespent?: 0 | 1 | 2 }, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Get roles a user is assigned to a project with
	 * @param	number	id					Id of project
	 * @param	number	parameters.userid	Id of user (0 = connected user)
	 * @return	Promise<unknown[]>			Array of role objects
	 */
	getRoles: (id: number, parameters?: { userid?: number }, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Validate a project
	 * @param	number	id				Project ID
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	validate: (
		id: number,
		data?: { notrigger?: number },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>
}
