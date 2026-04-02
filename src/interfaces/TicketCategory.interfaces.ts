import { z } from "zod/v4"

/**
 * Schema for ticket category (c_ticket_category dictionary).
 * Endpoint: GET /setup/dictionary/ticket_categories
 */
export const TicketCategorySchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Category code */
		code: z.string().nullable(),
		/** @type string — Display position */
		pos: z.string().nullable(),
		/** @type string — Category label */
		label: z.string().nullable(),
		/** @type string — Use as default (0 or 1) */
		use_default: z.string().nullable(),
		/** @type string|null — Description */
		description: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface TicketCategory extends z.infer<typeof TicketCategorySchema> {}
