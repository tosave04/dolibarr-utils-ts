import { DolibarrApi } from "../DolibarrApi.class.js"
import type { Subscription } from "../interfaces/Subscription.interfaces.js"

export function subscriptions(this: DolibarrApi): ReturnType<typeof subscriptionsTypes> {
	const list = this.commonList<SubscriptionsListParameters, Subscription>("subscriptions")

	const create = this.commonCreate<Subscription>("subscriptions")

	const deleteObject = this.commonDelete("subscriptions")

	const getById = this.commonGetById<{}, Subscription>("subscriptions")

	const update = this.commonUpdate<Subscription>("subscriptions")

	return {
		list,
		create,
		delete: deleteObject,
		getById,
		update,
	}
}

export type SubscriptionsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function subscriptionsTypes(this: DolibarrApi): {
	/**
	 * List subscriptions
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.sqlfilters		Other criteria to filter answers separated by a comma
	 * @param	string	parameters.properties		Restrict the data returned to these properties
	 * @param	boolean	parameters.pagination_data	If true, response will include pagination data
	 * @return	Promise<Subscription[]>
	 */
	list: (parameters?: SubscriptionsListParameters | undefined, init?: RequestInit) => Promise<Subscription[]>

	/**
	 * Create subscription object
	 * @param	Partial<Subscription>	data	Request data (requires fk_adherent, dateh, datef, amount)
	 * @return	Promise<number>					ID of subscription
	 */
	create: (data: Partial<Subscription>, init?: RequestInit) => Promise<number>

	/**
	 * Delete subscription
	 * @param	number	id	Subscription ID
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
	 * Get properties of a subscription object by id
	 * @param	number					id		ID of subscription
	 * @return	Promise<Subscription>			Subscription object
	 */
	getById: (id: number, parameters?: {} | undefined, init?: RequestInit) => Promise<Subscription>

	/**
	 * Update subscription
	 * @param	number					id		ID of subscription to update
	 * @param	Partial<Subscription>	data	Data
	 * @return	Promise<Subscription>
	 */
	update: (id: number, data: Partial<Subscription>, init?: RequestInit) => Promise<Subscription>
}
