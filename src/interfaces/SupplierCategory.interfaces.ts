import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Schema for supplier category returned by Categorie::getListForItem().
 * Endpoint: GET /thirdparties/{id}/supplier_categories
 */
export const SupplierCategorySchema = z
	.object({
		/** @type int — Category ID */
		id: numstr.nullable(),
		/** @type int — Parent category ID */
		fk_parent: numstr.nullable(),
		/** @type string — Category label */
		label: z.string().nullable(),
		/** @type string — Description */
		description: z.string().nullable(),
		/** @type string — Color code */
		color: z.string().nullable(),
		/** @type int — Display position */
		position: numstr.nullable(),
		/** @type int — Thirdparty ID */
		socid: numstr.nullable(),
		/** @type string — Category type */
		type: z.string().nullable(),
		/** @type int — Entity ID */
		entity: numstr.nullable(),
		/** @type array — Extra fields key-value pairs */
		array_options: z.record(z.string(), z.unknown()).nullable(),
		/** @type int — Visibility flag */
		visible: numstr.nullable(),
		/** @type string — External reference */
		ref_ext: z.string().nullable(),
		/** @type array|null — Multilingual labels {lang: {label, description, note?}} */
		multilangs: z.record(z.string(), z.unknown()).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface SupplierCategory extends z.infer<typeof SupplierCategorySchema> {}
