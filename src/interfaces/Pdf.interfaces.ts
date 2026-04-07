import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Schema for PDF document metadata.
 */
export const PdfSchema = z
	.object({
		/** @type string — PDF file name */
		filename: z.string().nullable(),
		/** @type int — File size in bytes */
		filesize: numstr.nullable(),
		/** @type string — Base64 encoded PDF content */
		content: z.string().nullable(),
		/** @type string — Language code */
		langcode: z.string().nullable(),
		/** @type string — Template name */
		template: z.string().nullable(),
		/** @type string — Encoding type ("base64") */
		encoding: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Pdf extends z.infer<typeof PdfSchema> {}
