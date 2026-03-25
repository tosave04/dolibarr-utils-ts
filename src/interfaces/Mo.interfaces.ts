import { z } from "zod"

export const MoSchema = z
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
		fk_bom: z.any(),
		fk_product: z.any(),
		fk_warehouse: z.any(),
		fk_soc: z.any(),
		fk_project: z.any(),
		qty: z.any(),
		date_start_planned: z.any(),
		date_end_planned: z.any(),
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

export interface Mo extends z.infer<typeof MoSchema> {}
