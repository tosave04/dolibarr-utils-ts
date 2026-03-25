import { z } from "zod/v4"

export const PartnershipSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		status: z.any(),
		fk_type: z.any(),
		fk_soc: z.any(),
		fk_member: z.any(),
		date_partnership_start: z.any(),
		date_partnership_end: z.any(),
		reason_decline_or_cancel: z.any(),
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

export interface Partnership extends z.infer<typeof PartnershipSchema> {}
