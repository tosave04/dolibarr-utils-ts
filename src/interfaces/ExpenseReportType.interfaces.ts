import { z } from "zod/v4"

/**
 * Schema for expense report type (c_type_fees dictionary).
 * Endpoint: GET /setup/dictionary/expense_report_types
 */
export const ExpenseReportTypeSchema = z
	.object({
		/** @type string — Type ID */
		id: z.string().nullable(),
		/** @type string — Type code */
		code: z.string().nullable(),
		/** @type string — Type label */
		label: z.string().nullable(),
		/** @type string|null — Accountancy code */
		accountancy_code: z.string().nullable(),
		/** @type string — Active status (0 or 1) */
		active: z.string().nullable(),
		/** @type string|null — Module name */
		module: z.string().nullable(),
		/** @type string — Display position */
		position: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface ExpenseReportType extends z.infer<typeof ExpenseReportTypeSchema> {}
