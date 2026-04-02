import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for Dolibarr Category objects (Categorie class).
 *
 * Extends CommonObjectSchema with Category-specific fields from
 * `htdocs/categories/class/categorie.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `Categories._cleanObjectDatas()` in `api_categories.class.php`
 * are omitted from CommonObjectSchema before extending.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/categories/class/categorie.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/categories/class/api_categories.class.php
 */
export const CategorySchema = CommonObjectSchema.omit({
	statut: true,
	canvas: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
	contact_id: true,
	country_id: true,
	country_code: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	fk_account: true,
	fk_project: true,
})
	.extend({
		/** @type int — Parent category ID (0=root) */
		fk_parent: z.number().nullable(),
		/** @type string — Category label */
		label: z.string().nullable(),
		/** @type string — Category description */
		description: z.string().nullable(),
		/** @type string — Category color (hex without #) */
		color: z.string().nullable(),
		/** @type int — Display position */
		position: z.number().nullable(),
		/** @type int — Visibility (1=visible, 0=hidden) */
		visible: z.number().nullable(),
		/** @type int|string — Category type (0=product, 1=supplier, 2=customer, 3=member, 4=contact, 5=account, 6=project, 7=user, 8=bank_account, 9=bank_line, 10=warehouse, 11=ticket, 12=knowledgemanagement) */
		type: numstr.nullable(),
		/** @type Categorie[] — Child categories (populated by get_filles) */
		childs: z.array(z.record(z.string(), z.unknown())),
		/** @type Record<langCode, Record<field, value>> — Multilingual labels */
		multilangs: z.record(z.string(), z.record(z.string(), z.string())),
	})
	.partial()
	.catchall(z.any())

export interface Category extends z.infer<typeof CategorySchema> {}
