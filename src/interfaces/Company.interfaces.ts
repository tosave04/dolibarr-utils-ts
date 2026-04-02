import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for company properties returned by setup endpoint.
 * Endpoint: GET /setup/company
 */
export const CompanySchema = z
	.object({
		// ── Identifiers ──
		/** @type int — Company ID */
		id: z.number().nullable(),
		entity: z.number().nullable(),
		ref: z.string().nullable(),
		ref_ext: z.string().nullable(),
		import_key: z.string().nullable(),
		module: z.string().nullable(),
		object: z.string().nullable(),

		// ── General info ──
		name: z.string().nullable(),
		name_alias: z.string().nullable(),
		particulier: z.number().nullable(),
		address: z.string().nullable(),
		zip: z.string().nullable(),
		town: z.string().nullable(),
		status: z.number().nullable(),
		statut: numstr.nullable(),
		state_id: numstr.nullable(),
		country_id: numstr.nullable(),
		country_code: z.string().nullable(),
		region_id: z.number().nullable(),

		// ── Contact info ──
		phone: z.string().nullable(),
		fax: z.string().nullable(),
		email: z.string().nullable(),
		url: z.string().nullable(),
		no_email: z.number().nullable(),
		socialnetworks: z.record(z.string(), z.string()).nullable(),

		// ── Social media URLs ──
		facebook_url: z.string().nullable(),
		twitter_url: z.string().nullable(),
		linkedin_url: z.string().nullable(),
		instagram_url: z.string().nullable(),
		youtube_url: z.string().nullable(),
		github_url: z.string().nullable(),

		// ── Barcode ──
		barcode: z.string().nullable(),
		barcode_type: z.number().nullable(),
		barcode_type_coder: z.string().nullable(),

		// ── Legal identification ──
		idprof1: z.string().nullable(),
		siren: z.string().nullable(),
		idprof2: z.string().nullable(),
		siret: z.string().nullable(),
		idprof3: z.string().nullable(),
		ape: z.string().nullable(),
		idprof4: z.string().nullable(),
		idprof5: z.string().nullable(),
		idprof6: z.string().nullable(),

		// ── Tax ──
		tva_assuj: numstr.nullable(),
		tva_intra: z.string().nullable(),
		localtax1_assuj: z.number().nullable(),
		localtax1_value: numstr.nullable(),
		localtax2_assuj: z.number().nullable(),
		localtax2_value: numstr.nullable(),

		// ── Company info ──
		managers: z.string().nullable(),
		capital: numstr.nullable(),
		typent_id: z.number().nullable(),
		typent_code: z.string().nullable(),

		// ── Discounts & commercial terms ──
		remise_percent: numstr.nullable(),
		remise_supplier_percent: numstr.nullable(),
		mode_reglement_id: z.number().nullable(),
		cond_reglement_id: z.number().nullable(),
		deposit_percent: numstr.nullable(),

		// ── Dates ──
		date_creation: numstr.nullable(),
		date_modification: numstr.nullable(),
		date_validation: numstr.nullable(),
		date_cloture: numstr.nullable(),

		// ── User references ──
		user_creation: z.number().nullable(),
		user_creation_id: z.number().nullable(),
		user_modification: z.number().nullable(),
		user_modification_id: z.number().nullable(),
		user_author: z.number().nullable(),
		user_valid: z.number().nullable(),
		user_validation: z.number().nullable(),
		user_validation_id: z.number().nullable(),
		user_closing_id: z.number().nullable(),
		commercial_id: z.number().nullable(),

		// ── Codes ──
		code_client: z.string().nullable(),
		code_fournisseur: z.string().nullable(),
		code_compta_client: z.string().nullable(),
		code_compta: z.string().nullable(),
		accountancy_code_customer: z.string().nullable(),
		code_compta_fournisseur: z.string().nullable(),
		accountancy_code_supplier: z.string().nullable(),
		code_compta_product: z.string().nullable(),
		accountancy_code_sell: z.string().nullable(),
		accountancy_code_buy: z.string().nullable(),

		// ── Notes ──
		note_private: z.string().nullable(),
		note_public: z.string().nullable(),

		// ── Prospect ──
		stcomm_id: z.number().nullable(),
		stcomm_picto: z.string().nullable(),
		status_prospect_label: z.string().nullable(),
		price_level: z.number().nullable(),

		// ── Amounts ──
		outstanding_limit: numstr.nullable(),
		order_min_amount: numstr.nullable(),
		supplier_order_min_amount: numstr.nullable(),

		// ── Hierarchy ──
		parent: z.number().nullable(),

		// ── Locale / Web ──
		default_lang: z.string().nullable(),
		webservices_url: z.string().nullable(),
		webservices_key: z.string().nullable(),

		// ── Logos ──
		logo: z.string().nullable(),
		logo_small: z.string().nullable(),
		logo_mini: z.string().nullable(),
		logo_squarred: z.string().nullable(),
		logo_squarred_small: z.string().nullable(),
		logo_squarred_mini: z.string().nullable(),

		// ── Multicurrency & warehouse ──
		fk_multicurrency: z.number().nullable(),
		multicurrency_code: z.string().nullable(),
		fk_warehouse: z.number().nullable(),

		// ── Partnerships / bank ──
		partnerships: z.array(z.record(z.string(), z.unknown())),
		bank_account: z.record(z.string(), z.unknown()).nullable(),

		// ── CommonObject inherited ──
		canvas: z.string().nullable(),
		fk_project: z.number().nullable(),
		user: z.number().nullable(),
		origin: z.string().nullable(),
		origin_id: z.number().nullable(),
		demand_reason_id: z.number().nullable(),
		transport_mode_id: z.number().nullable(),
		shipping_method_id: z.number().nullable(),
		model_pdf: z.string().nullable(),
		last_main_doc: z.string().nullable(),
		fk_bank: z.number().nullable(),
		fk_account: z.number().nullable(),
		specimen: z.number().nullable(),

		// ── Extra fields & dynamic containers ──
		array_options: z.record(z.string(), z.unknown()).nullable(),
		array_languages: z.record(z.string(), z.record(z.string(), z.string())).nullable(),
		contacts_ids: z.array(z.record(z.string(), z.union([z.string(), z.number()]))).nullable(),
		linked_objects: z.record(z.string(), z.unknown()).nullable(),
		linkedObjectsIds: z.record(z.string(), z.record(z.string(), numstr)).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Company extends z.infer<typeof CompanySchema> {}
