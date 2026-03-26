import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Category } from "../interfaces/Category.interfaces.js"
import type { Member, MemberType } from "../interfaces/Member.interfaces.js"

export function members(this: DolibarrApi): ReturnType<typeof membersTypes> {
	const list = this.commonList<MembersListParameters, Member>("members")

	const create = this.commonCreate<Member>("members")

	const deleteObject = this.commonDelete("members")

	const getById = this.commonGetById<{}, Member>("members")

	const update = this.commonUpdate<Member>("members")

	const getByThirdparty = (thirdparty: number, init?: RequestInit) =>
		this.get<Member>(`members/thirdparty/${thirdparty}`, undefined, init)

	const getByThirdpartyEmail = (email: string, init?: RequestInit) =>
		this.get<Member>(`members/thirdparty/email/${email}`, undefined, init)

	const getByThirdpartyBarcode = (barcode: string, init?: RequestInit) =>
		this.get<Member>(`members/thirdparty/barcode/${barcode}`, undefined, init)

	const getByThirdpartyAccounts = (site: string, key_account: string, init?: RequestInit) =>
		this.get<Member>(`members/thirdparty/accounts/${site}/${key_account}`, undefined, init)

	const getSubscriptions = (id: number, init?: RequestInit) =>
		this.get<unknown[]>(`members/${id}/subscriptions`, undefined, init)

	const createSubscription = (
		id: number,
		data: { start_date: string; end_date: string; amount: number; label?: string },
		init?: RequestInit
	) => this.post<number>(`members/${id}/subscriptions`, data, init)

	const getCategories = (
		id: number,
		parameters?: { sortfield?: string; sortorder?: "ASC" | "DESC"; limit?: number; page?: number },
		init?: RequestInit
	) => this.get<Category[]>(`members/${id}/categories`, parameters, init)

	const listTypes = (parameters?: MemberTypesListParameters, init?: RequestInit) =>
		this.get<MemberType[]>("members/types", parameters, init)

	const getType = (id: number, init?: RequestInit) =>
		this.get<MemberType>(`members/types/${id}`, undefined, init)

	const createType = (data: Partial<MemberType>, init?: RequestInit) =>
		this.post<number>("members/types", data, init)

	const updateType = (id: number, data: Partial<MemberType>, init?: RequestInit) =>
		this.put<MemberType>(`members/types/${id}`, data, init)

	const deleteType = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`members/types/${id}`, undefined, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getByThirdparty,
		getByThirdpartyEmail,
		getByThirdpartyBarcode,
		getByThirdpartyAccounts,
		getSubscriptions,
		createSubscription,
		getCategories,
		listTypes,
		getType,
		createType,
		updateType,
		deleteType,
	}
}

export type MembersListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	typeid?: string
	category?: number
	sqlfilters?: string
	properties?: string
}

export type MemberTypesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
}

export declare function membersTypes(this: DolibarrApi): {
	/**
	 * List members
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.typeid		ID of the type of member
	 * @param	number	parameters.category		Use this param to filter list by category
	 * @param	string	parameters.sqlfilters	Other criteria to filter answers separated by a comma. Syntax example "(t.ref:like:'SO-%') and (t.date_creation:<:'20160101')"
	 * @param	string	parameters.properties	Restrict the data returned to these properties. Ignored if empty. Comma separated list of properties names
	 * @return	Promise<Member[]>				Array of member objects
	 */
	list: (parameters?: MembersListParameters | undefined, init?: RequestInit) => Promise<Member[]>

	/**
	 * Create member object
	 * @param	Partial<Member>	data	Request data
	 * @return	Promise<number>			ID of member
	 */
	create: (data: Partial<Member>, init?: RequestInit) => Promise<number>

	/**
	 * Delete member
	 * @param	number	id	Member ID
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
	 * Get properties of a member object by id
	 * @param	number			id		ID of member
	 * @return	Promise<Member>			Member object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Member>

	/**
	 * Update member
	 * @param	number			id		ID of member to update
	 * @param	Partial<Member>	data	Data
	 * @return	Promise<Member>
	 */
	update: (id: number, data: Partial<Member>, init?: RequestInit) => Promise<Member>

	/**
	 * Get properties of a member object by linked thirdparty
	 * @param	number			thirdparty	ID of third party
	 * @return	Promise<Member>				Member object
	 */
	getByThirdparty: (thirdparty: number, init?: RequestInit) => Promise<Member>

	/**
	 * Get properties of a member object by linked thirdparty email
	 * @param	string			email	Email of third party
	 * @return	Promise<Member>			Member object
	 */
	getByThirdpartyEmail: (email: string, init?: RequestInit) => Promise<Member>

	/**
	 * Get properties of a member object by linked thirdparty barcode
	 * @param	string			barcode	Barcode of third party
	 * @return	Promise<Member>			Member object
	 */
	getByThirdpartyBarcode: (barcode: string, init?: RequestInit) => Promise<Member>

	/**
	 * Get properties of a member object by linked thirdparty account
	 * @param	string			site		Site key
	 * @param	string			key_account	Account key
	 * @return	Promise<Member>				Member object
	 */
	getByThirdpartyAccounts: (site: string, key_account: string, init?: RequestInit) => Promise<Member>

	/**
	 * List subscriptions of a member
	 * @param	number	id	ID of member
	 * @return	Promise<unknown[]>	Array of subscription objects
	 */
	getSubscriptions: (id: number, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Add a subscription for a member
	 * @param	number	id					ID of member
	 * @param	string	data.start_date		Start date (timestamp)
	 * @param	string	data.end_date		End date (timestamp)
	 * @param	number	data.amount			Amount (may be 0)
	 * @param	string	data.label			Label
	 * @return	Promise<number>				ID of subscription
	 */
	createSubscription: (
		id: number,
		data: { start_date: string; end_date: string; amount: number; label?: string },
		init?: RequestInit
	) => Promise<number>

	/**
	 * Get categories for a member
	 * @param	number	id					ID of member
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @return	Promise<Category[]>
	 */
	getCategories: (
		id: number,
		parameters?: { sortfield?: string; sortorder?: "ASC" | "DESC"; limit?: number; page?: number },
		init?: RequestInit
	) => Promise<Category[]>

	/**
	 * List members types
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @param	string	parameters.properties	Restrict returned properties
	 * @return	Promise<MemberType[]>			Array of member type objects
	 */
	listTypes: (parameters?: MemberTypesListParameters, init?: RequestInit) => Promise<MemberType[]>

	/**
	 * Get properties of a member type object
	 * @param	number				id		ID of member type
	 * @return	Promise<MemberType>			Member type object
	 */
	getType: (id: number, init?: RequestInit) => Promise<MemberType>

	/**
	 * Create member type object
	 * @param	Partial<MemberType>	data	Request data
	 * @return	Promise<number>				ID of member type
	 */
	createType: (data: Partial<MemberType>, init?: RequestInit) => Promise<number>

	/**
	 * Update member type
	 * @param	number				id		ID of member type to update
	 * @param	Partial<MemberType>	data	Data
	 * @return	Promise<MemberType>
	 */
	updateType: (id: number, data: Partial<MemberType>, init?: RequestInit) => Promise<MemberType>

	/**
	 * Delete member type
	 * @param	number	id	Member type ID
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteType: (
		id: number,
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>
}
