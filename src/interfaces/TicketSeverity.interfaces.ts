import { z } from "zod/v4"

/**
 * Schema for ticket severity (c_ticket_severity dictionary).
 * Endpoint: GET /setup/dictionary/ticket_severities
 */
export const TicketSeveritySchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Severity code */
		code: z.string().nullable(),
		/** @type string — Display position */
		pos: z.string().nullable(),
		/** @type string — Severity label */
		label: z.string().nullable(),
		/** @type string — Use as default (0 or 1) */
		use_default: z.string().nullable(),
		/** @type string — Color code */
		color: z.string().nullable(),
		/** @type string|null — Description */
		description: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface TicketSeverity extends z.infer<typeof TicketSeveritySchema> {}
