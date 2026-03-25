import { z } from "zod"
import { LinkedObjectsIdsSchema } from "./LinkedObjectsIds.interfaces.js"

export const InterventionLineSchema = z
	.object({
		id: z.any(),
		fk_fichinter: z.any(),
		description: z.any(),
		desc: z.any(),
		date: z.any(),
		datei: z.any(),
		duration: z.any(),
		duree: z.any(),
		rang: z.any(),
		total_ht: z.any(),
		total_tva: z.any(),
		total_ttc: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface InterventionLine extends z.infer<typeof InterventionLineSchema> {}

export const InterventionSchema = z
	.object({
		id: z.any(),
		entity: z.any(),
		ref: z.any(),
		ref_ext: z.any(),
		ref_client: z.any(),
		socid: z.any(),
		fk_soc: z.any(),
		statut: z.any(),
		status: z.any(),
		fk_contrat: z.any(),
		fk_project: z.any(),
		fk_projet: z.any(),
		datec: z.any(),
		date_creation: z.any(),
		datev: z.any(),
		date_validation: z.any(),
		datee: z.any(),
		date_end: z.any(),
		description: z.any(),
		note_public: z.any(),
		note_private: z.any(),
		duration: z.any(),
		duree: z.any(),
		lines: z.array(InterventionLineSchema),
		validateFieldsErrors: z.array(z.any()),
		import_key: z.any(),
		array_options: z.any(),
		array_languages: z.any(),
		linked_objects: z.any(),
		linkedObjectsIds: LinkedObjectsIdsSchema.or(z.null()).or(z.any()),
		linkedObjectsFullLoaded: z.any(),
		canvas: z.any(),
		contact_id: z.any(),
		user: z.any(),
		origin: z.any(),
		origin_id: z.any(),
		country_id: z.any(),
		country_code: z.any(),
		state_id: z.any(),
		region_id: z.any(),
		barcode_type: z.any(),
		barcode_type_coder: z.any(),
		model_pdf: z.any(),
		last_main_doc: z.any(),
		fk_bank: z.any(),
		fk_account: z.any(),
		mode_reglement_id: z.any(),
		mode_reglement_code: z.any(),
		cond_reglement_id: z.any(),
		cond_reglement_code: z.any(),
		deposit_percent: z.any(),
		module_source: z.any(),
		pos_source: z.any(),
	})
	.partial()
	.catchall(z.any())

export interface Intervention extends z.infer<typeof InterventionSchema> {}
