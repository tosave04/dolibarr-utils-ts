import { z } from "zod/v4"

/**
 * Schema for extrafield definition metadata.
 * Endpoint: GET /setup/extrafields
 * Nested structure: result[elementtype][name] = ExtraField
 */
export const ExtraFieldSchema = z
	.object({
		/** @type int — Extrafield ID */
		id: z.string().nullable(),
		/** @type string — Field type (varchar, int, text, select, etc.) */
		type: z.string().nullable(),
		/** @type string — Field label */
		label: z.string().nullable(),
		/** @type string — Field size/length */
		size: z.string().nullable(),
		/** @type string — Element type this field belongs to */
		elementtype: z.string().nullable(),
		/** @type mixed|null — Default value */
		default: z.unknown().nullable(),
		/** @type mixed|null — Computed expression */
		computed: z.unknown().nullable(),
		/** @type string — Unique constraint (0 or 1) */
		unique: z.string().nullable(),
		/** @type string — Required constraint (0 or 1) */
		required: z.string().nullable(),
		/** @type object|null — Parameters (options, etc.) */
		param: z.record(z.string(), z.unknown()).nullable(),
		/** @type string — Display position */
		pos: z.string().nullable(),
		/** @type string — Always editable (0 or 1) */
		alwayseditable: z.string().nullable(),
		/** @type mixed|null — Permission expression */
		perms: z.unknown().nullable(),
		/** @type string — List visibility */
		list: z.string().nullable(),
		/** @type string — Printable (0 or 1) */
		printable: z.string().nullable(),
		/** @type string — Totalizable (0 or 1) */
		totalizable: z.string().nullable(),
		/** @type string|null — Language file */
		langs: z.string().nullable(),
		/** @type string|null — Help tooltip text */
		help: z.string().nullable(),
		/** @type string|null — CSS class for edit mode */
		css: z.string().nullable(),
		/** @type string|null — CSS class for view mode */
		cssview: z.string().nullable(),
		/** @type string|null — CSS class for list mode */
		csslist: z.string().nullable(),
		/** @type int|null — Author user ID */
		fk_user_author: z.string().nullable(),
		/** @type int|null — Last modifier user ID */
		fk_user_modif: z.string().nullable(),
		/** @type string|null — Creation date */
		datec: z.string().nullable(),
		/** @type string|null — Last modification timestamp */
		tms: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ExtraField extends z.infer<typeof ExtraFieldSchema> {}
