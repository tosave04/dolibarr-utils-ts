import { DolibarrApi } from "../DolibarrApi.class.js"
import type { SupplierOrder } from "../interfaces/SupplierOrder.interfaces.js"

export function supplierorders(this: DolibarrApi): ReturnType<typeof supplierordersTypes> {
	const list = this.commonList<SupplierOrdersListParameters, SupplierOrder>("supplierorders")

	const create = this.commonCreate<SupplierOrder>("supplierorders")

	const deleteObject = this.commonDelete("supplierorders")

	const getById = this.commonGetById<{}, SupplierOrder>("supplierorders")

	const update = this.commonUpdate<SupplierOrder>("supplierorders")

	const getContacts = (id: number, parameters: { source: string; type?: string }, init?: RequestInit) =>
		this.get<unknown[]>(`supplierorders/${id}/contacts`, parameters, init)

	const addContact = (
		id: number,
		contactid: number,
		type: string,
		source: string,
		init?: RequestInit
	) => this.post<{ success: { code: number; message: string } }>(`supplierorders/${id}/contact/${contactid}/${type}/${source}`, undefined, init)

	const deleteContact = (
		id: number,
		contactid: number,
		type: string,
		source: string,
		init?: RequestInit
	) => this.delete<{ success: { code: number; message: string } }>(`supplierorders/${id}/contact/${contactid}/${type}/${source}`, undefined, init)

	const validate = (id: number, data?: { idwarehouse?: number; notrigger?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`supplierorders/${id}/validate`, data, init)

	const approve = (id: number, data?: { idwarehouse?: number; secondlevel?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`supplierorders/${id}/approve`, data, init)

	const makeOrder = (
		id: number,
		data: { date: number; method: number; comment?: string },
		init?: RequestInit
	) => this.post<{ success: { code: number; message: string } }>(`supplierorders/${id}/makeorder`, data, init)

	const receiveOrder = (
		id: number,
		data: {
			closeopenorder?: number
			comment?: string
			lines: { id: number; fk_product: number; qty: number; warehouse: number; price?: number; comment?: string; eatby?: number; sellby?: number; batch?: number; notrigger?: number }[]
		},
		init?: RequestInit
	) => this.post<{ success: { code: number; message: string } }>(`supplierorders/${id}/receive`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		getContacts,
		addContact,
		deleteContact,
		validate,
		approve,
		makeOrder,
		receiveOrder,
	}
}

export type SupplierOrdersListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	product_ids?: string
	status?: "draft" | "validated" | "approved" | "running" | "received_start" | "received_end" | "cancelled" | "refused"
	sqlfilters?: string
	sqlfilterlines?: string
	properties?: string
	pagination_data?: boolean
}

export declare function supplierordersTypes(this: DolibarrApi): {
	/**
	 * List supplier orders
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter orders of (example '1' or '1,2,3')
	 * @param	string	parameters.product_ids		Product ids to filter orders of (example '1' or '1,2,3')
	 * @param	string	parameters.status			Filter by order status
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.sqlfilterlines	Other criteria to filter lines
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<SupplierOrder[]>
	 */
	list: (parameters?: SupplierOrdersListParameters | undefined, init?: RequestInit) => Promise<SupplierOrder[]>

	/**
	 * Create supplier order object
	 * @param	Partial<SupplierOrder>	data	Request data
	 * @return	Promise<number>					ID of supplier order
	 */
	create: (data: Partial<SupplierOrder>, init?: RequestInit) => Promise<number>

	/**
	 * Delete supplier order
	 * @param	number	id	Supplier order ID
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
	 * Get properties of a supplier order object by id
	 * @param	number					id		ID of supplier order
	 * @return	Promise<SupplierOrder>			Supplier order object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<SupplierOrder>

	/**
	 * Update supplier order
	 * @param	number					id		ID of supplier order to update
	 * @param	Partial<SupplierOrder>	data	Data
	 * @return	Promise<SupplierOrder>
	 */
	update: (id: number, data: Partial<SupplierOrder>, init?: RequestInit) => Promise<SupplierOrder>

	/**
	 * Get contacts of given supplier order
	 * @param	number	id					ID of supplier order
	 * @param	string	parameters.source	Source of the contact (internal, external, all)
	 * @param	string	parameters.type		Type of the contact (BILLING, SHIPPING, CUSTOMER, SALESREPFOLL, ...)
	 * @return	Promise<unknown[]>
	 */
	getContacts: (id: number, parameters: { source: string; type?: string }, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Add a contact to a supplier order
	 * @param	number	id			ID of supplier order
	 * @param	number	contactid	ID of contact to add
	 * @param	string	type		Type of the contact (BILLING, SHIPPING, CUSTOMER, SALESREPFOLL, ...)
	 * @param	string	source		Source of the contact (external, internal)
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	addContact: (
		id: number,
		contactid: number,
		type: string,
		source: string,
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Unlink a contact from a supplier order
	 * @param	number	id			ID of supplier order
	 * @param	number	contactid	ID of contact to unlink
	 * @param	string	type		Type of the contact (BILLING, SHIPPING, CUSTOMER, SALESREPFOLL, ...)
	 * @param	string	source		Source of the contact (internal, external)
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteContact: (
		id: number,
		contactid: number,
		type: string,
		source: string,
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Validate a supplier order
	 * @param	number	id					Order ID
	 * @param	number	data.idwarehouse	Warehouse ID
	 * @param	number	data.notrigger		1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	validate: (
		id: number,
		data?: { idwarehouse?: number; notrigger?: number },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Approve a supplier order
	 * @param	number	id					Order ID
	 * @param	number	data.idwarehouse	Warehouse ID
	 * @param	number	data.secondlevel	Second level approval
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	approve: (
		id: number,
		data?: { idwarehouse?: number; secondlevel?: number },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Send a supplier order to the vendor
	 * @param	number	id				Order ID
	 * @param	number	data.date		Date (unix timestamp in sec)
	 * @param	number	data.method		Method
	 * @param	string	data.comment	Comment
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	makeOrder: (
		id: number,
		data: { date: number; method: number; comment?: string },
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>

	/**
	 * Receive the order and dispatch products
	 * @param	number	id						Order ID
	 * @param	number	data.closeopenorder		Close order if everything is received
	 * @param	string	data.comment			Comment
	 * @param	array	data.lines				Array of product dispatches
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	receiveOrder: (
		id: number,
		data: {
			closeopenorder?: number
			comment?: string
			lines: {
				id: number
				fk_product: number
				qty: number
				warehouse: number
				price?: number
				comment?: string
				eatby?: number
				sellby?: number
				batch?: number
				notrigger?: number
			}[]
		},
		init?: RequestInit
	) => Promise<{ success: { code: number; message: string } }>
}
