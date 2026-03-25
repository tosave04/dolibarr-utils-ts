import { DolibarrApi } from "../DolibarrApi.class.js"
import type { EventAttendee } from "../interfaces/EventAttendee.interfaces.js"

export function eventattendees(this: DolibarrApi): ReturnType<typeof eventattendeesTypes> {
	const list = (parameters?: EventAttendeesListParameters, init?: RequestInit) =>
		this.get<EventAttendee[]>("eventattendees", parameters, init)

	const create = (data: Partial<EventAttendee>, init?: RequestInit) =>
		this.post<number>("eventattendees", data, init)

	const getById = (id: number, init?: RequestInit) =>
		this.get<EventAttendee>(`eventattendees/${id}`, undefined, init)

	const getByRef = (ref: string, init?: RequestInit) =>
		this.get<EventAttendee>(`eventattendees/ref/${ref}`, undefined, init)

	const updateById = (id: number, data: Partial<EventAttendee>, init?: RequestInit) =>
		this.put<EventAttendee>(`eventattendees/${id}`, data, init)

	const updateByRef = (ref: string, data: Partial<EventAttendee>, init?: RequestInit) =>
		this.put<EventAttendee>(`eventattendees/ref/${ref}`, data, init)

	const deleteById = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`eventattendees/${id}`, undefined, init)

	const deleteByRef = (ref: string, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`eventattendees/ref/${ref}`, undefined, init)

	return { list, create, getById, getByRef, updateById, updateByRef, deleteById, deleteByRef }
}

export type EventAttendeesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

export declare function eventattendeesTypes(this: DolibarrApi): {
	/**
	 * List event attendees
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<EventAttendee[]>
	 */
	list: (parameters?: EventAttendeesListParameters | undefined, init?: RequestInit) => Promise<EventAttendee[]>

	/**
	 * Create event attendee
	 * @param	Partial<EventAttendee>	data	Request data
	 * @return	Promise<number>					ID of event attendee
	 */
	create: (data: Partial<EventAttendee>, init?: RequestInit) => Promise<number>

	/**
	 * Get event attendee by ID
	 * @param	number	id	ID of event attendee
	 * @return	Promise<EventAttendee>
	 */
	getById: (id: number, init?: RequestInit) => Promise<EventAttendee>

	/**
	 * Get event attendee by ref
	 * @param	string	ref	Ref of event attendee
	 * @return	Promise<EventAttendee>
	 */
	getByRef: (ref: string, init?: RequestInit) => Promise<EventAttendee>

	/**
	 * Update event attendee by ID
	 * @param	number					id		ID of event attendee
	 * @param	Partial<EventAttendee>	data	Data
	 * @return	Promise<EventAttendee>
	 */
	updateById: (id: number, data: Partial<EventAttendee>, init?: RequestInit) => Promise<EventAttendee>

	/**
	 * Update event attendee by ref
	 * @param	string					ref		Ref of event attendee
	 * @param	Partial<EventAttendee>	data	Data
	 * @return	Promise<EventAttendee>
	 */
	updateByRef: (ref: string, data: Partial<EventAttendee>, init?: RequestInit) => Promise<EventAttendee>

	/**
	 * Delete event attendee by ID
	 * @param	number	id	ID of event attendee
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteById: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Delete event attendee by ref
	 * @param	string	ref	Ref of event attendee
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteByRef: (ref: string, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>
}
