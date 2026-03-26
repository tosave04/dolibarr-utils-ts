import { z } from "zod/v4"

export const WebhookTargetSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		url: z.any(),
		trigger_codes: z.any(),
		status: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		import_key: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface WebhookTarget extends z.infer<typeof WebhookTargetSchema> {}
