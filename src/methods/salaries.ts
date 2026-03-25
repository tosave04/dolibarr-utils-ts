import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Salary, PaymentSalary } from "../interfaces/Salary.interfaces.js"

export function salaries(this: DolibarrApi): ReturnType<typeof salariesTypes> {
	const list = this.commonList<SalariesListParameters, Salary>("salaries")

	const create = this.commonCreate<Salary>("salaries")

	const getById = this.commonGetById<{}, Salary>("salaries")

	const update = this.commonUpdate<Salary>("salaries")

	const getAllPayments = (parameters?: SalariesPaymentsListParameters, init?: RequestInit) =>
		this.get<PaymentSalary[]>(`salaries/payments`, parameters, init)

	const getPayment = (pid: number, init?: RequestInit) =>
		this.get<PaymentSalary>(`salaries/payments/${pid}`, undefined, init)

	const addPayment = (id: number, data: Partial<PaymentSalary>, init?: RequestInit) =>
		this.post<number>(`salaries/${id}/payments`, data, init)

	const updatePayment = (id: number, data: Partial<PaymentSalary>, init?: RequestInit) =>
		this.put<PaymentSalary>(`salaries/${id}/payments`, data, init)

	return {
		list,
		create,
		getById,
		update,
		getAllPayments,
		getPayment,
		addPayment,
		updatePayment,
	}
}

export type SalariesListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
}

export type SalariesPaymentsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
}

export declare function salariesTypes(this: DolibarrApi): {
	/**
	 * List salaries
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @return	Promise<Salary[]>
	 */
	list: (parameters?: SalariesListParameters | undefined, init?: RequestInit) => Promise<Salary[]>

	/**
	 * Create salary object
	 * @param	Partial<Salary>	data	Request data (fk_user, label, amount required)
	 * @return	Promise<number>			ID of salary
	 */
	create: (data: Partial<Salary>, init?: RequestInit) => Promise<number>

	/**
	 * Get salary by ID
	 * @param	number	id		ID of salary
	 * @return	Promise<Salary>
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Salary>

	/**
	 * Update salary
	 * @param	number			id		ID of salary to update
	 * @param	Partial<Salary>	data	Data
	 * @return	Promise<Salary>
	 */
	update: (id: number, data: Partial<Salary>, init?: RequestInit) => Promise<Salary>

	/**
	 * Get the list of payment of salaries
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @return	Promise<PaymentSalary[]>
	 */
	getAllPayments: (parameters?: SalariesPaymentsListParameters | undefined, init?: RequestInit) => Promise<PaymentSalary[]>

	/**
	 * Get a given payment
	 * @param	number	pid		ID of payment salary
	 * @return	Promise<PaymentSalary>
	 */
	getPayment: (pid: number, init?: RequestInit) => Promise<PaymentSalary>

	/**
	 * Create payment salary on a salary
	 * @param	number					id		ID of salary
	 * @param	Partial<PaymentSalary>	data	Payment data (paiementtype, datepaye, chid, amounts, accountid)
	 * @return	Promise<number>					ID of payment salary
	 */
	addPayment: (id: number, data: Partial<PaymentSalary>, init?: RequestInit) => Promise<number>

	/**
	 * Update payment salary
	 * @param	number					id		ID of payment salary
	 * @param	Partial<PaymentSalary>	data	Data
	 * @return	Promise<PaymentSalary>
	 */
	updatePayment: (id: number, data: Partial<PaymentSalary>, init?: RequestInit) => Promise<PaymentSalary>
}
