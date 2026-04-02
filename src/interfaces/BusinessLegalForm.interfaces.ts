import { z } from "zod/v4"

/**
 * Schema for legal form of business (c_forme_juridique dictionary).
 * Endpoint: GET /setup/dictionary/legal_form
 */
export const BusinessLegalFormSchema = z
	.object({
		/** @type string — Row ID */
		rowid: z.string().nullable(),
		/** @type string — Legal form code */
		code: z.string().nullable(),
		/** @type string — Country ID (foreign key to c_country) */
		fk_pays: z.string().nullable(),
		/** @type string — Label of the legal form */
		libelle: z.string().nullable(),
		/** @type string — Whether VAT exempted (0 or 1) */
		isvatexempted: z.string().nullable(),
		/** @type string — Active status (0 or 1) */
		active: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
		/** @type string — Display position */
		position: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface BusinessLegalForm extends z.infer<typeof BusinessLegalFormSchema> {}
