import { z } from "zod/v4"

export const WorkstationSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		label: z.any(),
		status: z.any(),
		type: z.any(),
		description: z.any(),
		nb_operators_required: z.any(),
		thm_operator_estimated: z.any(),
		thm_machine_estimated: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		import_key: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Workstation extends z.infer<typeof WorkstationSchema> {}
