import { z } from "zod"

export const BomSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		label: z.any(),
		description: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		status: z.any(),
		fk_product: z.any(),
		fk_warehouse: z.any(),
		qty: z.any(),
		efficiency: z.any(),
		duration: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		date_valid: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		fk_user_valid: z.any(),
		import_key: z.any(),
		model_pdf: z.any(),
		last_main_doc: z.any(),
		lines: z.array(z.any()),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Bom extends z.infer<typeof BomSchema> {}

export const BomLineSchema = z
	.object({
		id: z.any(),
		rowid: z.any(),
		fk_bom: z.any(),
		fk_product: z.any(),
		fk_bom_child: z.any(),
		label: z.any(),
		description: z.any(),
		qty: z.any(),
		qty_frozen: z.any(),
		disable_stock_change: z.any(),
		efficiency: z.any(),
		position: z.any(),
		import_key: z.any(),
		fk_unit: z.any(),
		fk_default_workstation: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface BomLine extends z.infer<typeof BomLineSchema> {}
