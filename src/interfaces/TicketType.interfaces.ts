import { z } from "zod/v4"

/**
 * Schema for ticket type (c_ticket_type dictionary).
 * Endpoint: GET /setup/dictionary/ticket_types
 */
export const TicketTypeSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Type code */
		code: z.string().nullable(),
		/** @type string — Display position */
		pos: z.string().nullable(),
		/** @type string — Type label */
		label: z.string().nullable(),
		/** @type string — Use as default (0 or 1) */
		use_default: z.string().nullable(),
		/** @type string|null — Description */
		description: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface TicketType extends z.infer<typeof TicketTypeSchema> {}
