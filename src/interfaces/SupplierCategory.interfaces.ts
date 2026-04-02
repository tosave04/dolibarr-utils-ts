import { z } from "zod/v4"

/**
 * Schema for supplier category returned by Categorie::getListForItem().
 * Endpoint: GET /thirdparties/{id}/supplier_categories
 */
export const SupplierCategorySchema = z
	.object({
		/** @type int — Category ID */
		id: z.number().nullable(),
		/** @type int — Parent category ID */
		fk_parent: z.number().nullable(),
		/** @type string — Category label */
		label: z.string().nullable(),
		/** @type string — Description */
		description: z.string().nullable(),
		/** @type string — Color code */
		color: z.string().nullable(),
		/** @type int — Display position */
		position: z.number().nullable(),
		/** @type int — Thirdparty ID */
		socid: z.number().nullable(),
		/** @type string — Category type */
		type: z.string().nullable(),
		/** @type int — Entity ID */
		entity: z.number().nullable(),
		/** @type array — Extra fields key-value pairs */
		array_options: z.record(z.string(), z.unknown()).nullable(),
		/** @type int — Visibility flag */
		visible: z.number().nullable(),
		/** @type string — External reference */
		ref_ext: z.string().nullable(),
		/** @type array|null — Multilingual labels {lang: {label, description, note?}} */
		multilangs: z.record(z.string(), z.unknown()).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface SupplierCategory extends z.infer<typeof SupplierCategorySchema> {}
