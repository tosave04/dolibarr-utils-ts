import { DolibarrApi } from "../DolibarrApi.class.js"
import type { WebhookTarget } from "../interfaces/WebhookTarget.interfaces.js"

export function webhook(this: DolibarrApi): ReturnType<typeof webhookTypes> {
	const list = this.commonList<WebhookListParameters, WebhookTarget>("webhook")

	const getById = this.commonGetById<{}, WebhookTarget>("webhook")

	const create = this.commonCreate<WebhookTarget>("webhook")

	const update = this.commonUpdate<WebhookTarget>("webhook")

	const deleteTarget = this.commonDelete("webhook")

	const listTriggers = (init?: RequestInit) => this.get<Record<string, string>>("webhook/triggers", undefined, init)

	return { list, getById, create, update, delete: deleteTarget, listTriggers }
}

export type WebhookListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
	properties?: string
	pagination_data?: boolean
}

export declare function webhookTypes(this: DolibarrApi): {
	/**
	 * List webhook targets
	 * @param	string	parameters.sortfield		Sort field
	 * @param	string	parameters.sortorder		Sort order
	 * @param	number	parameters.limit			Limit for list
	 * @param	number	parameters.page				Page number
	 * @param	string	parameters.sqlfilters		SQL filters
	 * @param	string	parameters.properties		Restrict returned properties (comma separated)
	 * @param	boolean	parameters.pagination_data	Include pagination data
	 * @return	Promise<WebhookTarget[]>
	 */
	list: (parameters?: WebhookListParameters, init?: RequestInit) => Promise<WebhookTarget[]>

	/**
	 * Get webhook target by ID
	 * @param	number	id	ID of webhook target
	 * @return	Promise<WebhookTarget>
	 */
	getById: (id: number, parameters?: {}, init?: RequestInit) => Promise<WebhookTarget>

	/**
	 * Create a webhook target
	 * @param	object	data	Webhook target data (url and trigger_codes required)
	 * @return	Promise<number>	Created target ID
	 */
	create: (data: Partial<WebhookTarget>, init?: RequestInit) => Promise<number>

	/**
	 * Update a webhook target
	 * @param	number	id		ID of webhook target to update
	 * @param	object	data	Webhook target data
	 * @return	Promise<WebhookTarget>
	 */
	update: (id: number, data: Partial<WebhookTarget>, init?: RequestInit) => Promise<WebhookTarget>

	/**
	 * Delete a webhook target
	 * @param	number	id	ID of webhook target to delete
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	delete: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * List available triggers
	 * @return	Promise<Record<string, string>>	Object with trigger codes as keys and labels as values
	 */
	listTriggers: (init?: RequestInit) => Promise<Record<string, string>>
}
