import { z } from "zod/v4"

export const ZapierHookSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		url: z.any(),
		event: z.any(),
		module: z.any(),
		action: z.any(),
		status: z.any(),
		fk_user: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		import_key: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface ZapierHook extends z.infer<typeof ZapierHookSchema> {}
