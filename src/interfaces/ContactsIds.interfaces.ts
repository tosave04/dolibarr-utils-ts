import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Sub-schema for contact assignment entries returned by getListOfContacts().
 *
 * Contains the contact info + the type of link. Used in object->contacts_ids.
 *
 * @see CommonObject::liste_contact() in commonobject.class.php
 */
export const ContactsIdsSchema = z
	.object({
		/** @type int|string — Parent object ID */
		parentId: numstr,
		/** @type string — Contact source ('internal' or 'external') */
		source: z.string(),
		/** @type int|string — Thirdparty ID */
		socid: numstr,
		/** @type int|string — Contact ID */
		id: numstr,
		/** @type string — Full name (deprecated, use lastname) */
		nom: z.string(),
		/** @type string — Civility code */
		civility: z.string(),
		/** @type string — Last name */
		lastname: z.string(),
		/** @type string — First name */
		firstname: z.string(),
		/** @type string — Email address */
		email: z.string(),
		/** @type string — User login */
		login: z.string(),
		/** @type string — Photo filename */
		photo: z.string(),
		/** @type string — Gender ('man', 'woman', 'other') */
		gender: z.string(),
		/** @type int|string — Contact link status (0=inactive, 1=active, 3=pending, 4=done, 5=not done) */
		statuscontact: numstr,
		/** @type int|string — Contact type row ID */
		rowid: numstr,
		/** @type string — Contact type code (e.g. 'BILLING', 'SHIPPING') */
		code: z.string(),
		/** @type string — Contact type label */
		libelle: z.string(),
		/** @type int|string — Contact type status */
		status: numstr,
		/** @type int|string — Contact type ID (fk_c_type_contact) */
		fk_c_type_contact: numstr,
	})
	.partial()
	.catchall(z.any())

export interface ContactsIds extends z.infer<typeof ContactsIdsSchema> {}
