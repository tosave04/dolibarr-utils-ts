import { z } from "zod/v4"

export const ObjectLinkSchema = z
	.object({
		id: z.any(),
		fk_source: z.any(),
		sourcetype: z.any(),
		fk_target: z.any(),
		targettype: z.any(),
		relationtype: z.any(),
		date_creation: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface ObjectLink extends z.infer<typeof ObjectLinkSchema> {}
