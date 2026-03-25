import { z } from "zod"

export const SubscriptionSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		fk_adherent: z.any(),
		dateh: z.any(),
		datef: z.any(),
		amount: z.any(),
		fk_bank: z.any(),
		note: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		datec: z.any(),
		date_creation: z.any(),
		tms: z.any(),
		date_modification: z.any(),
		fk_user_author: z.any(),
		fk_user_modif: z.any(),
		fk_type: z.any(),
		validateFieldsErrors: z.array(z.any()),
		import_key: z.any(),
		array_options: z.any(),
		array_languages: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Subscription extends z.infer<typeof SubscriptionSchema> {}
