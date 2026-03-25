import { z } from "zod"

export const SalarySchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		label: z.any(),
		fk_user: z.any(),
		fk_account: z.any(),
		fk_type_payment: z.any(),
		fk_project: z.any(),
		amount: z.any(),
		datesp: z.any(),
		dateep: z.any(),
		paye: z.any(),
		status: z.any(),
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

export interface Salary extends z.infer<typeof SalarySchema> {}

export const PaymentSalarySchema = z
	.object({
		id: z.any(),
		ref: z.any(),
		fk_salary: z.any(),
		datec: z.any(),
		datepaye: z.any(),
		datep: z.any(),
		amount: z.any(),
		amounts: z.any(),
		paiementtype: z.any(),
		fk_typepayment: z.any(),
		num_paiement: z.any(),
		num_payment: z.any(),
		fk_bank: z.any(),
		fk_user_creat: z.any(),
		fk_user_modif: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		array_options: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface PaymentSalary extends z.infer<typeof PaymentSalarySchema> {}
