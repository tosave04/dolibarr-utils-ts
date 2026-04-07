import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Schema for document download content.
 * Endpoint: GET /documents/download
 */
export const DocumentContentSchema = z
	.object({
		/** @type string — File name */
		filename: z.string().nullable(),
		/** @type string — MIME content type */
		"content-type": z.string().nullable(),
		/** @type int — File size in bytes */
		filesize: numstr.nullable(),
		/** @type string — Base64 encoded file content */
		content: z.string().nullable(),
		/** @type string — Encoding type ("base64") */
		encoding: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface DocumentContent extends z.infer<typeof DocumentContentSchema> {}
