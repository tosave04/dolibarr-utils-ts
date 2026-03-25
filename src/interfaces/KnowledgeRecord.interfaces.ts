import { z } from "zod/v4"

export const KnowledgeRecordSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		status: z.any(),
		question: z.any(),
		answer: z.any(),
		lang: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		fk_user_valid: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		date_validation: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		import_key: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface KnowledgeRecord extends z.infer<typeof KnowledgeRecordSchema> {}
