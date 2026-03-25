import { z } from "zod/v4"

export const EventAttendeeSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		status: z.any(),
		fk_soc: z.any(),
		fk_actioncomm: z.any(),
		fk_project: z.any(),
		ip: z.any(),
		lastname: z.any(),
		firstname: z.any(),
		email: z.any(),
		company: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		date_creation: z.any(),
		date_modification: z.any(),
		date_subscription: z.any(),
		amount: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		import_key: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface EventAttendee extends z.infer<typeof EventAttendeeSchema> {}
