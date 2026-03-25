import { DolibarrApi } from "../DolibarrApi.class.js"
import type { ExpenseReport, ExpenseReportPayment } from "../interfaces/ExpenseReport.interfaces.js"

export function expensereports(this: DolibarrApi): ReturnType<typeof expensereportsTypes> {
	const list = this.commonList<ExpenseReportsListParameters, ExpenseReport>("expensereports")

	const create = this.commonCreate<ExpenseReport>("expensereports")

	const deleteObject = this.commonDelete("expensereports")

	const getById = this.commonGetById<{}, ExpenseReport>("expensereports")

	const update = this.commonUpdate<ExpenseReport>("expensereports")

	const validate = this.commonValidate<ExpenseReport>("expensereports")

	const approve = (id: number, init?: RequestInit) =>
		this.post<ExpenseReport>(`expensereports/${id}/approve`, undefined, init)

	const deny = (id: number, data: { details: string; notrigger?: number }, init?: RequestInit) =>
		this.post<ExpenseReport>(`expensereports/${id}/deny`, data, init)

	const getAllPayments = (parameters?: ExpenseReportsPaymentsListParameters, init?: RequestInit) =>
		this.get<ExpenseReportPayment[]>("expensereports/payments", parameters, init)

	const getPaymentById = (id: number, init?: RequestInit) =>
		this.get<ExpenseReportPayment>(`expensereports/payments/${id}`, undefined, init)

	const addPayment = (
		id: number,
		data: {
			datepaid: string
			fk_typepayment: number
			amounts: Record<string, number>
			accountid?: number
			num_payment?: string
			comment?: string
			chqemetteur?: string
			chqbank?: string
		},
		init?: RequestInit
	) => this.post<number>(`expensereports/${id}/payments`, data, init)

	const updatePayment = (id: number, data: Partial<ExpenseReportPayment>, init?: RequestInit) =>
		this.put<ExpenseReportPayment>(`expensereports/${id}/payments`, data, init)

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
		validate,
		approve,
		deny,
		getAllPayments,
		getPaymentById,
		addPayment,
		updatePayment,
	}
}

export type ExpenseReportsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	user_ids?: string
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export type ExpenseReportsPaymentsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
}

export declare function expensereportsTypes(this: DolibarrApi): {
	/**
	 * List expense reports
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.user_ids			User ids filter (example '1' or '1,2,3')
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<ExpenseReport[]>
	 */
	list: (parameters?: ExpenseReportsListParameters | undefined, init?: RequestInit) => Promise<ExpenseReport[]>

	/**
	 * Create expense report object
	 * @param	Partial<ExpenseReport>	data	Request data
	 * @return	Promise<number>					ID of expense report
	 */
	create: (data: Partial<ExpenseReport>, init?: RequestInit) => Promise<number>

	/**
	 * Delete expense report
	 * @param	number	id	Expense report ID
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
	 * Get properties of an expense report object by id
	 * @param	number					id		ID of expense report
	 * @return	Promise<ExpenseReport>			Expense report object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<ExpenseReport>

	/**
	 * Update expense report
	 * @param	number					id		ID of expense report to update
	 * @param	Partial<ExpenseReport>	data	Data
	 * @return	Promise<ExpenseReport>
	 */
	update: (id: number, data: Partial<ExpenseReport>, init?: RequestInit) => Promise<ExpenseReport>

	/**
	 * Validate an expense report
	 * @param	number	id				ID of expense report
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<ExpenseReport>
	 */
	validate: (id: number, data?: { notrigger?: number }, init?: RequestInit) => Promise<ExpenseReport>

	/**
	 * Approve an expense report
	 * @param	number	id	ID of expense report
	 * @return	Promise<ExpenseReport>
	 */
	approve: (id: number, init?: RequestInit) => Promise<ExpenseReport>

	/**
	 * Deny an expense report
	 * @param	number	id				ID of expense report
	 * @param	string	data.details	Reason for denial
	 * @param	number	data.notrigger	1=Does not execute triggers, 0=execute triggers
	 * @return	Promise<ExpenseReport>
	 */
	deny: (id: number, data: { details: string; notrigger?: number }, init?: RequestInit) => Promise<ExpenseReport>

	/**
	 * Get list of all payments of expense reports
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @return	Promise<ExpenseReportPayment[]>
	 */
	getAllPayments: (parameters?: ExpenseReportsPaymentsListParameters | undefined, init?: RequestInit) => Promise<ExpenseReportPayment[]>

	/**
	 * Get a payment of an expense report
	 * @param	number	id	ID of payment
	 * @return	Promise<ExpenseReportPayment>
	 */
	getPaymentById: (id: number, init?: RequestInit) => Promise<ExpenseReportPayment>

	/**
	 * Add a payment to an expense report
	 * @param	number	id						ID of expense report
	 * @param	string	data.datepaid			Date of payment
	 * @param	number	data.fk_typepayment		Payment type ID
	 * @param	object	data.amounts			Amounts keyed by expense report ID
	 * @param	number	data.accountid			Bank account ID
	 * @param	string	data.num_payment		Payment number
	 * @param	string	data.comment			Comment
	 * @param	string	data.chqemetteur		Cheque emitter
	 * @param	string	data.chqbank			Cheque bank
	 * @return	Promise<number>					ID of payment
	 */
	addPayment: (
		id: number,
		data: {
			datepaid: string
			fk_typepayment: number
			amounts: Record<string, number>
			accountid?: number
			num_payment?: string
			comment?: string
			chqemetteur?: string
			chqbank?: string
		},
		init?: RequestInit
	) => Promise<number>

	/**
	 * Update a payment of an expense report
	 * @param	number						id		ID of expense report
	 * @param	Partial<ExpenseReportPayment>	data	Payment data
	 * @return	Promise<ExpenseReportPayment>
	 */
	updatePayment: (id: number, data: Partial<ExpenseReportPayment>, init?: RequestInit) => Promise<ExpenseReportPayment>
}
