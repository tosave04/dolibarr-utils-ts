import { z } from "zod"

export const ReceptionSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		ref_supplier: z.any(),
		socid: z.any(),
		fk_soc: z.any(),
		fk_project: z.any(),
		label: z.any(),
		description: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		status: z.any(),
		statut: z.any(),
		origin_id: z.any(),
		origin_type: z.any(),
		tracking_number: z.any(),
		tracking_url: z.any(),
		billed: z.any(),
		model_pdf: z.any(),
		last_main_doc: z.any(),
		date_delivery: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		date_valid: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		fk_user_valid: z.any(),
		fk_shipping_method: z.any(),
		weight: z.any(),
		weight_units: z.any(),
		trueWeight: z.any(),
		size_units: z.any(),
		trueWidth: z.any(),
		trueHeight: z.any(),
		trueDepth: z.any(),
		import_key: z.any(),
		array_options: z.any(),
		lines: z.array(z.any()),
		linkedObjectsIds: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Reception extends z.infer<typeof ReceptionSchema> {}
