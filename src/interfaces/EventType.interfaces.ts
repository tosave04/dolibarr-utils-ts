import { z } from "zod/v4"

/**
 * Schema for event type (c_actioncomm dictionary).
 * Endpoint: GET /setup/dictionary/event_types
 */
export const EventTypeSchema = z
	.object({
		/** @type string — Event type ID */
		id: z.string().nullable(),
		/** @type string — Event type code */
		code: z.string().nullable(),
		/** @type string — Event category type */
		type: z.string().nullable(),
		/** @type string — Event type label */
		label: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface EventType extends z.infer<typeof EventTypeSchema> {}
