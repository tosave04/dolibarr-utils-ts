import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Line } from "../interfaces/Line.interfaces.js"
import type { SupplierInvoice } from "../interfaces/SupplierInvoice.interfaces.js"

export function supplierinvoices(this: DolibarrApi): ReturnType<typeof supplierinvoicesTypes> {
	const list = this.commonList<SupplierInvoicesListParameters, SupplierInvoice>("supplierinvoices")

	const create = this.commonCreate<SupplierInvoice>("supplierinvoices")

	const deleteObject = this.commonDelete("supplierinvoices")

	const getById = this.commonGetById<{}, SupplierInvoice>("supplierinvoices")

	const update = this.commonUpdate<SupplierInvoice>("supplierinvoices")

	const validate = (id: number, data?: { idwarehouse?: number; notrigger?: number }, init?: RequestInit) =>
		this.post<{ success: { code: number; message: string } }>(`supplierinvoices/${id}/validate`, data, init)

	const setToDraft = this.commonSetToDraft<SupplierInvoice>("supplierinvoices")

	const getPayments = (id: number, init?: RequestInit) =>
		this.get<unknown[]>(`supplierinvoices/${id}/payments`, undefined, init)

	const addPayment = (
		id: number,
		data: {
			datepaye: number
			payment_mode_id: number
			closepaidinvoices: "yes" | "no"
			accountid: number
			num_payment?: string
			comment?: string
			chqemetteur?: string
			chqbank?: string
			amount?: number
		},
		init?: RequestInit
	) => this.post<number>(`supplierinvoices/${id}/payments`, data, init)

	const getLines = this.commonGetLines<{}>("supplierinvoices")

	const addLine = this.commonAddLine("supplierinvoices")

	const updateLine = this.commonUpdateLine<SupplierInvoice>("supplierinvoices")

	const deleteLine = this.commonDeleteLine("supplierinvoices")

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		validate,
		setToDraft,
		getPayments,
		addPayment,
		getLines,
		addLine,
		updateLine,
		deleteLine,
	}
}

export type SupplierInvoicesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	thirdparty_ids?: string
	status?: "draft" | "unpaid" | "paid" | "cancelled"
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function supplierinvoicesTypes(this: DolibarrApi): {
	/**
	 * List supplier invoices
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.thirdparty_ids	Thirdparty ids to filter invoices of (example '1' or '1,2,3')
	 * @param	string	parameters.status			Filter by invoice status : draft | unpaid | paid | cancelled
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<SupplierInvoice[]>
	 */
	list: (parameters?: SupplierInvoicesListParameters | undefined, init?: RequestInit) => Promise<SupplierInvoice[]>

	/**
	 * Create supplier invoice object
	 * @param	Partial<SupplierInvoice>	data	Request data
	 * @return	Promise<number>						ID of supplier invoice
	 */
	create: (data: Partial<SupplierInvoice>, init?: RequestInit) => Promise<number>

	/**
	 * Delete supplier invoice
	 * @param	number	id	Supplier invoice ID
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
	 * Get properties of a supplier invoice object by id
	 * @param	number						id		ID of supplier invoice
	 * @return	Promise<SupplierInvoice>			Supplier invoice object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<SupplierInvoice>

	/**
	 * Update supplier invoice
	 * @param	number						id		ID of supplier invoice to update
	 * @param	Partial<SupplierInvoice>	data	Data
	 * @return	Promise<SupplierInvoice>
	 */
	update: (id: number, data: Partial<SupplierInvoice>, init?: RequestInit) => Promise<SupplierInvoice>

	/**
	 * Validate a supplier invoice
	 * @param	number	id					Invoice ID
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
	 * Set a supplier invoice as draft
	 * @param	number						id	Invoice ID
	 * @return	Promise<SupplierInvoice>
	 */
	setToDraft: (id: number, init?: RequestInit) => Promise<SupplierInvoice>

	/**
	 * Get list of payments of a supplier invoice
	 * @param	number	id	ID of supplier invoice
	 * @return	Promise<unknown[]>
	 */
	getPayments: (id: number, init?: RequestInit) => Promise<unknown[]>

	/**
	 * Add payment line to a specific supplier invoice
	 * @param	number	id							ID of invoice
	 * @param	number	data.datepaye				Payment date (timestamp)
	 * @param	number	data.payment_mode_id		Payment mode ID
	 * @param	string	data.closepaidinvoices		Close paid invoices ('yes' or 'no')
	 * @param	number	data.accountid				Bank account ID
	 * @param	string	data.num_payment			Payment number (optional)
	 * @param	string	data.comment				Note (optional)
	 * @param	string	data.chqemetteur			Payment issuer (optional)
	 * @param	string	data.chqbank				Issuer bank name (optional)
	 * @param	number	data.amount					Amount of payment (optional, uses remain to pay if not set)
	 * @return	Promise<number>						Payment ID
	 */
	addPayment: (
		id: number,
		data: {
			datepaye: number
			payment_mode_id: number
			closepaidinvoices: "yes" | "no"
			accountid: number
			num_payment?: string
			comment?: string
			chqemetteur?: string
			chqbank?: string
			amount?: number
		},
		init?: RequestInit
	) => Promise<number>

	/**
	 * Get lines of a supplier invoice
	 * @param	number	id	ID of supplier invoice
	 * @return	Promise<Line[]>
	 */
	getLines: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Line[]>

	/**
	 * Add a line to a supplier invoice
	 * @param	number			id		ID of supplier invoice
	 * @param	Partial<Line>	data	Line data
	 * @return	Promise<number>
	 */
	addLine: (id: number, data: Partial<Line>, init?: RequestInit) => Promise<number>

	/**
	 * Update a line of a supplier invoice
	 * @param	number			id		ID of supplier invoice
	 * @param	number			lineid	ID of line to update
	 * @param	Partial<Line>	data	Line data
	 * @return	Promise<SupplierInvoice>
	 */
	updateLine: (id: number, lineid: number, data: Partial<Line>, init?: RequestInit) => Promise<SupplierInvoice>

	/**
	 * Delete a line of a supplier invoice
	 * @param	number	id		ID of supplier invoice
	 * @param	number	lineid	ID of line to delete
	 * @return	Promise<number>
	 */
	deleteLine: (id: number, lineid: number, init?: RequestInit) => Promise<number>
}
