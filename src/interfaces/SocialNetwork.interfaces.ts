import { z } from "zod/v4"

/**
 * Schema for social network (c_socialnetworks dictionary).
 * Endpoint: GET /setup/dictionary/social_networks
 */
export const SocialNetworkSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Entity ID */
		entity: z.string().nullable(),
		/** @type string — Social network code */
		code: z.string().nullable(),
		/** @type string — Social network label */
		label: z.string().nullable(),
		/** @type string — Profile URL template */
		url: z.string().nullable(),
		/** @type string — Icon CSS class */
		icon: z.string().nullable(),
		/** @type string — Active status (0 or 1) */
		active: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface SocialNetwork extends z.infer<typeof SocialNetworkSchema> {}
