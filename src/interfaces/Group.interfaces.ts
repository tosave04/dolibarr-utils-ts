import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces.js"

/**
 * Schema for user group.
 * Endpoint: GET /users/groups, GET /users/groups/{id}
 */
export const GroupSchema = z
	.object({
		// ── Identifiers ──
		/** @type int — Group ID */
		id: z.number().nullable(),
		entity: z.number().nullable(),
		ref: numstr.nullable(),
		ref_ext: z.string().nullable(),
		import_key: z.string().nullable(),

		// ── Group info ──
		nom: z.string().nullable(),
		name: z.string().nullable(),
		globalgroup: numstr.nullable(),

		// ── Dates ──
		datec: numstr.nullable(),
		datem: numstr.nullable(),
		tms: numstr.nullable(),
		date_creation: numstr.nullable(),
		date_validation: numstr.nullable(),
		date_modification: numstr.nullable(),
		date_cloture: numstr.nullable(),

		// ── Members (full PHP User objects — simplified inner type) ──
		members: z.record(
			z.string(),
			z
				.object({
					// Core user fields
					element: z.string().nullable(),
					table_element: z.string().nullable(),
					fk_element: z.string().nullable(),
					ismultientitymanaged: z.number().nullable(),
					picto: z.string().nullable(),
					id: z.string().nullable(),
					statut: z.string().nullable(),
					ldap_sid: z.string().nullable(),
					search_sid: z.string().nullable(),
					employee: z.string().nullable(),
					civility_code: z.string().nullable(),
					gender: z.string().nullable(),
					birth: z.string().nullable(),
					email: z.string().nullable(),
					personal_email: z.string().nullable(),
					socialnetworks: z.record(z.string(), z.string()).nullable(),
					skype: z.string().nullable(),
					twitter: z.string().nullable(),
					facebook: z.string().nullable(),
					linkedin: z.string().nullable(),
					job: z.string().nullable(),
					signature: z.string().nullable(),
					address: z.string().nullable(),
					zip: z.string().nullable(),
					town: z.string().nullable(),
					state_id: numstr.nullable(),
					state_code: z.string().nullable(),
					state: z.string().nullable(),
					office_phone: z.string().nullable(),
					office_fax: z.string().nullable(),
					user_mobile: z.string().nullable(),
					personal_mobile: z.string().nullable(),
					admin: z.string().nullable(),
					login: z.string().nullable(),
					api_key: z.string().nullable(),
					entity: z.string().nullable(),
					pass: z.string().nullable(),
					pass_indatabase: z.string().nullable(),
					pass_indatabase_crypted: z.string().nullable(),
					pass_temp: z.string().nullable(),
					datec: z.number().nullable(),
					datem: z.number().nullable(),
					socid: numstr.nullable(),
					contact_id: z.number().nullable(),
					fk_member: z.number().nullable(),
					fk_user: numstr.nullable(),
					fk_user_expense_validator: z.number().nullable(),
					fk_user_holiday_validator: z.number().nullable(),
					clicktodial_url: z.string().nullable(),
					clicktodial_login: z.string().nullable(),
					clicktodial_password: z.string().nullable(),
					clicktodial_poste: z.string().nullable(),
					datelastlogin: z.string().nullable(),
					datepreviouslogin: z.string().nullable(),
					iplastlogin: z.string().nullable(),
					ippreviouslogin: z.string().nullable(),
					datestartvalidity: z.string().nullable(),
					dateendvalidity: z.string().nullable(),
					photo: z.string().nullable(),
					lang: z.string().nullable(),

					// Rights (nested permission records)
					rights: z
						.object({
							user: z
								.object({
									user: z.record(z.string(), z.unknown()),
									self: z.record(z.string(), z.unknown()),
									user_advance: z.record(z.string(), z.unknown()),
									self_advance: z.record(z.string(), z.unknown()),
									group_advance: z.record(z.string(), z.unknown()),
								})
								.partial(),
						})
						.partial()
						.nullable(),
					all_permissions_are_loaded: z.number().nullable(),
					nb_rights: z.number().nullable(),

					// User groups & config
					user_group_list: z.record(z.string(), z.unknown()).nullable(),
					conf: z.record(z.string(), z.unknown()).nullable(),
					default_values: z.record(z.string(), z.unknown()).nullable(),
					lastsearch_values_tmp: z.record(z.string(), z.unknown()).nullable(),
					lastsearch_values: z.record(z.string(), z.unknown()).nullable(),
					users: z.array(z.record(z.string(), z.unknown())).nullable(),
					parentof: z.record(z.string(), z.unknown()).nullable(),

					// HR
					accountancy_code: z.string().nullable(),
					thm: numstr.nullable(),
					tjm: numstr.nullable(),
					salary: numstr.nullable(),
					salaryextra: numstr.nullable(),
					weeklyhours: numstr.nullable(),
					color: z.string().nullable(),
					dateemployment: z.string().nullable(),
					dateemploymentend: z.string().nullable(),
					default_c_exp_tax_cat: z.number().nullable(),
					ref_employee: z.string().nullable(),
					national_registration_number: z.string().nullable(),
					default_range: numstr.nullable(),
					fk_warehouse: z.number().nullable(),

					// Field definitions (metadata)
					fields: z.record(z.string(), z.record(z.string(), z.unknown())).nullable(),

					// Database connection (internal PHP state — opaque)
					db: z.record(z.string(), z.unknown()).nullable(),

					// Error handling
					error: z.string().nullable(),
					errorhidden: z.string().nullable(),
					errors: z.array(z.string()).nullable(),
					element_for_permission: z.string().nullable(),

					// CommonObject refs
					table_element_line: z.string().nullable(),
					import_key: z.string().nullable(),
					array_options: z.record(z.string(), z.unknown()).nullable(),
					array_languages: z.record(z.string(), z.unknown()).nullable(),
					contacts_ids: z.record(z.string(), z.unknown()).nullable(),
					linked_objects: z.record(z.string(), z.unknown()).nullable(),
					linkedObjectsIds: z.record(z.string(), z.unknown()).nullable(),
					linkedObjects: z.record(z.string(), z.unknown()).nullable(),
					oldcopy: z.record(z.string(), z.unknown()).nullable(),
					restrictiononfksoc: z.number().nullable(),
					context: z.array(z.string()).nullable(),
					canvas: z.string().nullable(),
					project: z.record(z.string(), z.unknown()).nullable(),
					fk_project: z.number().nullable(),
					projet: z.record(z.string(), z.unknown()).nullable(),
					fk_projet: z.number().nullable(),
					contact: z.record(z.string(), z.unknown()).nullable(),
					thirdparty: z.record(z.string(), z.unknown()).nullable(),
					user: z.record(z.string(), z.unknown()).nullable(),
					origin: z.string().nullable(),
					origin_id: numstr.nullable(),
					ref: z.string().nullable(),
					ref_ext: z.string().nullable(),
					ref_previous: z.string().nullable(),
					ref_next: z.string().nullable(),
					newref: z.string().nullable(),
					status: z.string().nullable(),
					country: z.string().nullable(),
					country_id: z.number().nullable(),
					country_code: z.string().nullable(),
					region_id: z.number().nullable(),
					region_code: z.string().nullable(),
					region: z.string().nullable(),
					barcode_type: z.number().nullable(),
					barcode_type_code: z.string().nullable(),
					barcode_type_label: z.string().nullable(),
					barcode_type_coder: z.string().nullable(),
					mode_reglement_id: z.number().nullable(),
					cond_reglement_id: z.number().nullable(),
					demand_reason_id: z.number().nullable(),
					transport_mode_id: z.number().nullable(),
					cond_reglement: z.string().nullable(),
					fk_delivery_address: z.number().nullable(),
					shipping_method_id: z.number().nullable(),
					model_pdf: z.string().nullable(),
					modelpdf: z.string().nullable(),
					last_main_doc: z.string().nullable(),
					fk_bank: z.number().nullable(),
					fk_account: z.number().nullable(),
					openid: z.string().nullable(),
					note_public: z.string().nullable(),
					note_private: z.string().nullable(),
					note: z.string().nullable(),
					total_ht: numstr.nullable(),
					total_tva: numstr.nullable(),
					total_localtax1: numstr.nullable(),
					total_localtax2: numstr.nullable(),
					total_ttc: numstr.nullable(),
					lines: z.array(z.record(z.string(), z.unknown())).nullable(),
					comments: z.array(z.record(z.string(), z.unknown())).nullable(),
					name: z.string().nullable(),
					lastname: z.string().nullable(),
					firstname: z.string().nullable(),
					civility_id: numstr.nullable(),
					date_creation: numstr.nullable(),
					date_validation: numstr.nullable(),
					date_modification: numstr.nullable(),
					date_cloture: numstr.nullable(),
					user_author: numstr.nullable(),
					user_creation: numstr.nullable(),
					user_creation_id: z.number().nullable(),
					user_valid: numstr.nullable(),
					user_validation: numstr.nullable(),
					user_validation_id: z.number().nullable(),
					user_closing_id: z.number().nullable(),
					user_modification: numstr.nullable(),
					user_modification_id: z.number().nullable(),
					next_prev_filter: z.string().nullable(),
					specimen: z.number().nullable(),
					sendtoid: numstr.nullable(),
					alreadypaid: numstr.nullable(),
					liste_limit: z.number().nullable(),
					clicktodial_loaded: z.number().nullable(),
					usergroup_entity: z.array(z.string()).nullable(),
				})
				.partial()
				.catchall(z.unknown()),
		),

		// ── Status ──
		statut: numstr.nullable(),
		status: numstr.nullable(),

		// ── Notes ──
		note_public: z.string().nullable(),
		note_private: z.string().nullable(),

		// ── User references ──
		user_author: numstr.nullable(),
		user_creation: numstr.nullable(),
		user_creation_id: z.number().nullable(),
		user_valid: numstr.nullable(),
		user_validation: numstr.nullable(),
		user_validation_id: z.number().nullable(),
		user_closing_id: z.number().nullable(),
		user_modification: numstr.nullable(),
		user_modification_id: z.number().nullable(),
		user: z.record(z.string(), z.unknown()).nullable(),
		contact_id: z.number().nullable(),

		// ── Links & containers ──
		origin: z.string().nullable(),
		origin_id: numstr.nullable(),
		contacts_ids: z.record(z.string(), z.unknown()).nullable(),
		linked_objects: z.record(z.string(), z.unknown()).nullable(),
		linkedObjectsIds: z.record(z.string(), z.unknown()).nullable(),
		array_options: z.record(z.string(), z.unknown()).nullable(),
		array_languages: z.record(z.string(), z.unknown()).nullable(),
		canvas: z.string().nullable(),
		fk_project: z.number().nullable(),

		// ── Misc ──
		lastname: z.string().nullable(),
		firstname: z.string().nullable(),
		civility_id: numstr.nullable(),
		country_id: z.number().nullable(),
		country_code: z.string().nullable(),
		state_id: z.number().nullable(),
		region_id: z.number().nullable(),
		barcode_type: z.number().nullable(),
		barcode_type_coder: z.string().nullable(),
		mode_reglement_id: z.number().nullable(),
		cond_reglement_id: z.number().nullable(),
		demand_reason_id: z.number().nullable(),
		transport_mode_id: z.number().nullable(),
		last_main_doc: z.string().nullable(),
		fk_bank: z.number().nullable(),
		fk_account: z.number().nullable(),
		specimen: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Group extends z.infer<typeof GroupSchema> {}
