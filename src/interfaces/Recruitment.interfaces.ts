import { z } from "zod/v4"

export const JobPositionSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		label: z.any(),
		description: z.any(),
		status: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		date_planned: z.any(),
		remuneration_suggested: z.any(),
		qty_planned: z.any(),
		fk_soc: z.any(),
		fk_project: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		fk_establishment: z.any(),
		fk_contrat_type: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		import_key: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface JobPosition extends z.infer<typeof JobPositionSchema> {}

export const CandidatureSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		status: z.any(),
		fk_recruitmentjobposition: z.any(),
		fk_soc: z.any(),
		fk_project: z.any(),
		description: z.any(),
		lastname: z.any(),
		firstname: z.any(),
		email: z.any(),
		phone: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		remuneration_requested: z.any(),
		remuneration_proposed: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		import_key: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Candidature extends z.infer<typeof CandidatureSchema> {}
