import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Schema for sales representative returned by Societe::getSalesRepresentatives().
 * Endpoint: GET /thirdparties/{id}/representatives
 */
export const RepresentativeSchema = z
	.object({
		/** @type int — User ID */
		id: numstr.nullable(),
		/** @type string — Last name */
		lastname: z.string().nullable(),
		/** @type string — First name */
		firstname: z.string().nullable(),
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type string — Phone number */
		phone: z.string().nullable(),
		/** @type string — Office phone */
		office_phone: z.string().nullable(),
		/** @type string — Office fax */
		office_fax: z.string().nullable(),
		/** @type string — User mobile phone */
		user_mobile: z.string().nullable(),
		/** @type string — Personal mobile phone */
		personal_mobile: z.string().nullable(),
		/** @type string — Job title */
		job: z.string().nullable(),
		/** @type int — Status (deprecated alias, use status) */
		statut: z.number().nullable(),
		/** @type int — Status (0=disabled, 1=enabled) */
		status: z.number().nullable(),
		/** @type int — Entity ID */
		entity: numstr.nullable(),
		/** @type string — Login */
		login: z.string().nullable(),
		/** @type string — Photo filename */
		photo: z.string().nullable(),
		/** @type string — Gender (man, woman, other) */
		gender: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Representative extends z.infer<typeof RepresentativeSchema> {}
