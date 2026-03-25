import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Task } from "../interfaces/Task.interfaces.js"

export function tasks(this: DolibarrApi): ReturnType<typeof tasksTypes> {
	const list = this.commonList<TasksListParameters, Task>("tasks")

	const create = this.commonCreate<Task>("tasks")

	const deleteObject = this.commonDelete("tasks")

	const getById = (id: number, parameters?: { includetimespent?: 0 | 1 | 2 }, init?: RequestInit) =>
		this.get<Task>(`tasks/${id}`, parameters, init)

	const update = this.commonUpdate<Task>("tasks")

	const getRoles = (id: number, parameters?: { userid?: number }, init?: RequestInit) =>
		this.get<unknown[]>(`tasks/${id}/roles`, parameters, init)

	const getTimeSpent = (id: number, timespent_id: number, init?: RequestInit) =>
		this.get<unknown>(`tasks/${id}/getTimeSpent/${timespent_id}`, undefined, init)

	const addTimeSpent = (
		id: number,
		data: { date: string; duration: number; product_id?: number; user_id?: number; note?: string },
		init?: RequestInit
	) => this.post<{ success: { code: number; message: string } }>(`tasks/${id}/addtimespent`, data, init)

	const updateTimeSpent = (
		id: number,
		timespent_id: number,
		data: { date: string; duration: number; product_id?: number; user_id?: number; note?: string },
		init?: RequestInit
	) => this.put<{ success: { code: number; message: string } }>(`tasks/${id}/timespent/${timespent_id}`, data, init)

	const deleteTimeSpent = (id: number, timespent_id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(
			`tasks/${id}/timespent/${timespent_id}`,
			undefined,
			init
		)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getRoles,
		getTimeSpent,
		addTimeSpent,
		updateTimeSpent,
		deleteTimeSpent,
	}
}

export type TasksListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
}

export declare function tasksTypes(this: DolibarrApi): {
	/**
	 * List tasks
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	Other criteria to filter answers separated by a comma. Syntax example "(t.ref:like:'SO-%') and (t.date_creation:<:'20160101')"
	 * @param	string	parameters.properties	Restrict the data returned to these properties. Ignored if empty. Comma separated list of properties names
	 * @return	Promise<Task[]>					Array of task objects
	 */
	list: (parameters?: TasksListParameters | undefined, init?: RequestInit) => Promise<Task[]>

	/**
	 * Create task object
	 * @param	Partial<Task>	data	Request data
	 * @return	Promise<number>			ID of task
	 */
	create: (data: Partial<Task>, init?: RequestInit) => Promise<number>

	/**
	 * Delete task
	 * @param	number	id	Task ID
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
	 * Get properties of a task object by id
	 * @param	number	id							ID of task
	 * @param	number	parameters.includetimespent	0=Return only task. 1=Include a summary of time spent, 2=Include details of time spent lines
	 * @return	Promise<Task>						Task object
	 */
	getById: (id: number, parameters?: { includetimespent?: 0 | 1 | 2 }, init?: RequestInit) => Promise<Task>

	/**
	 * Update task general fields (won't touch time spent of task)
	 * @param	number			id		Id of task to update
	 * @param	Partial<Task>	data	Data
	 * @return	Promise<Task>
	 */
	update: (id: number, data: Partial<Task>, init?: RequestInit) => Promise<Task>

	/**
	 * Get roles a user is assigned to a task with
	 * @param	number	id					Id of task
	 * @param	number	parameters.userid	Id of user (0 = connected user)
	 * @return	Promise<unknown[]>			Array of role objects
	 */
	getRoles: (id: number, parameters?: { userid?: number }, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Get time spent of a task
	 * @param	number	id				Id of task
	 * @param	number	timespent_id	Id of timespent
	 * @return	Promise<unknown>		Time spent object
	 */
	getTimeSpent: (id: number, timespent_id: number, init?: RequestInit) => Promise<unknown>

	/**
	 * Add time spent to a task of a project
	 * @param	number	id				Task ID
	 * @param	string	data.date		Date (YYYY-MM-DD HH:MI:SS in GMT)
	 * @param	number	data.duration	Duration in seconds (3600 = 1h)
	 * @param	number	data.product_id	The product id that is used
	 * @param	number	data.user_id	User (Use 0 for connected user)
	 * @param	string	data.note		Note
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	addTimeSpent: (
		id: number,
		data: { date: string; duration: number; product_id?: number; user_id?: number; note?: string },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Update time spent for a task of a project
	 * @param	number	id				Task ID
	 * @param	number	timespent_id	Time spent ID (llx_element_time.rowid)
	 * @param	string	data.date		Date (YYYY-MM-DD HH:MI:SS in GMT)
	 * @param	number	data.duration	Duration in seconds (3600 = 1h)
	 * @param	number	data.product_id	The product id that is used
	 * @param	number	data.user_id	User (Use 0 for connected user)
	 * @param	string	data.note		Note
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	updateTimeSpent: (
		id: number,
		timespent_id: number,
		data: { date: string; duration: number; product_id?: number; user_id?: number; note?: string },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Delete time spent for a task of a project
	 * @param	number	id				Task ID
	 * @param	number	timespent_id	Time spent ID (llx_element_time.rowid)
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteTimeSpent: (
		id: number,
		timespent_id: number,
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>
}
