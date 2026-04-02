import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for event attendee (ConferenceOrBoothAttendee).
 * Endpoint: GET /eventattendees, GET /eventattendees/{id}
 */
export const EventAttendeeSchema = z
	.object({
		// ── Identifiers ──
		/** @type int — Attendee ID */
		id: z.number().nullable(),
		/** @type int — Entity ID */
		entity: z.number().nullable(),
		/** @type string — Reference */
		ref: z.string().nullable(),
		/** @type string — External reference */
		ref_ext: z.string().nullable(),
		/** @type string — Import key */
		import_key: z.string().nullable(),

		// ── Attendee info ──
		/** @type int|string — Status */
		status: numstr.nullable(),
		/** @type int — Thirdparty ID */
		fk_soc: z.number().nullable(),
		/** @type int — Action/event ID */
		fk_actioncomm: z.number().nullable(),
		/** @type int — Project ID */
		fk_project: z.number().nullable(),
		/** @type string — IP address */
		ip: z.string().nullable(),
		/** @type string — Last name */
		lastname: z.string().nullable(),
		/** @type string — First name */
		firstname: z.string().nullable(),
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type string — Company name */
		company: z.string().nullable(),
		/** @type float|string — Amount */
		amount: numstr.nullable(),
		/** @type int|string — Subscription date (timestamp) */
		date_subscription: numstr.nullable(),

		// ── Notes ──
		/** @type string — Public note */
		note_public: z.string().nullable(),
		/** @type string — Private note */
		note_private: z.string().nullable(),

		// ── Dates ──
		/** @type int|string — Creation date (timestamp) */
		date_creation: numstr.nullable(),
		/** @type int|string — Modification date (timestamp) */
		date_modification: numstr.nullable(),

		// ── User references ──
		/** @type int — Creator user ID */
		fk_user_creat: z.number().nullable(),
		/** @type int — Last modifier user ID */
		fk_user_modif: z.number().nullable(),

		// ── Extra fields ──
		/** @type array — Extra fields key-value pairs */
		array_options: z.record(z.string(), z.unknown()).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface EventAttendee extends z.infer<typeof EventAttendeeSchema> {}
