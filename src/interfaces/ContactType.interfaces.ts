import { z } from "zod/v4"

/**
 * Schema for contact type dictionary (c_type_contact).
 * Endpoint: GET /setup/dictionary/contact_types
 */
export const ContactTypeSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Contact type code */
		code: z.string().nullable(),
		/** @type string — Element type (SQL alias of 'element' column) */
		type: z.string().nullable(),
		/** @type string — Translated label (SQL alias of 'libelle') */
		label: z.string().nullable(),
		/** @type string — Source ('internal' or 'external') */
		source: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
		/** @type string — Display position */
		position: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ContactType extends z.infer<typeof ContactTypeSchema> {}
