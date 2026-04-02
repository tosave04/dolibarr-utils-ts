import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for document metadata returned by ECM module.
 * Endpoint: GET /documents, PUT /documents/builddoc
 */
export const DocumentSchema = z
	.object({
		// ── Identifiers ──
		/** @type int|string — Document ID */
		id: numstr.nullable(),
		/** @type string — Reference */
		ref: z.string().nullable(),
		/** @type int|string — Entity ID */
		entity: numstr.nullable(),

		// ── File info ──
		/** @type string — File name */
		name: z.string().nullable(),
		/** @type string — File path */
		path: z.string().nullable(),
		/** @type string — First directory level name */
		level1name: z.string().nullable(),
		/** @type string — Relative file name */
		relativename: z.string().nullable(),
		/** @type string — Full file name with path */
		fullname: z.string().nullable(),
		/** @type int|string — File date (timestamp) */
		date: numstr.nullable(),
		/** @type int — File size in bytes */
		size: z.number().nullable(),
		/** @type string — MIME type */
		type: z.string().nullable(),
		/** @type string — File label */
		label: z.string().nullable(),
		/** @type string — File name (alternative) */
		filename: z.string().nullable(),
		/** @type string — File path (alternative) */
		filepath: z.string().nullable(),
		/** @type string — Full original path */
		fullpath_orig: z.string().nullable(),
		/** @type string — Share hash for public access */
		share: z.string().nullable(),

		// ── Metadata ──
		/** @type string — Description */
		description: z.string().nullable(),
		/** @type string — Keywords */
		keywords: z.string().nullable(),
		/** @type string — Cover image flag */
		cover: z.string().nullable(),
		/** @type int|string — Display position */
		position: numstr.nullable(),
		/** @type string — Generated or uploaded flag */
		gen_or_uploaded: z.string().nullable(),
		/** @type string — Extra parameters */
		extraparams: z.string().nullable(),
		/** @type string — Access control */
		acl: z.string().nullable(),

		// ── Source object ──
		/** @type string — Source object type */
		src_object_type: z.string().nullable(),
		/** @type int|string — Source object ID */
		src_object_id: numstr.nullable(),

		// ── Dates & users ──
		/** @type int|string — Creation date */
		date_c: numstr.nullable(),
		/** @type int|string — Modification date */
		date_m: numstr.nullable(),
		/** @type int|string — Creator user ID */
		fk_user_c: numstr.nullable(),
		/** @type int|string — Last modifier user ID */
		fk_user_m: numstr.nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Document extends z.infer<typeof DocumentSchema> {}
