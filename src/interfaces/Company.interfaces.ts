import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for the company setup object (`Societe` / `$mysoc`).
 *
 * Extends `CommonObjectSchema`. Returns the company data populated
 * via `$mysoc->setMysoc($conf)`.
 *
 * Properties sourced from:
 * - `htdocs/societe/class/societe.class.php` (Dolibarr v22.0.4)
 * - `htdocs/api/class/api_setup.class.php` (`getCompany` + `_cleanObjectDatas`)
 *
 * Note: `getCompany()` unsets before returning:
 * `pays`, `note`, `nom`, `lines`, `effectif`, `effectif_id`,
 * `forme_juridique_code`, `forme_juridique`, `mode_reglement_supplier_id`,
 * `cond_reglement_supplier_id`, `transport_mode_supplier_id`, `fk_prospectlevel`,
 * `total_ht`, `total_tva`, `total_localtax1`, `total_localtax2`, `total_ttc`,
 * `lastname`, `firstname`, `civility_id`, `client`, `prospect`, `fournisseur`,
 * `contact_id`, `fk_incoterms`, `label_incoterms`, `location_incoterms`
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/societe/class/societe.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/api/class/api_setup.class.php
 */
export const CompanySchema = CommonObjectSchema.extend({
	// ── Module metadata ──
	/** @type string — ID of module ('societe') */
	module: z.string().nullable(),
	/** @type string — Managed object element ID ('societe') */
	object: z.string().nullable(),

	// ── General info ──
	/** @type string — Alias names (commercial, trademark) */
	name_alias: z.string().nullable(),
	/** @type int — 1 if physical thirdparty, not a company */
	particulier: numstr.nullable(),
	/** @type string — Address */
	address: z.string().nullable(),
	/** @type string — Zip code */
	zip: z.string().nullable(),
	/** @type string — Town */
	town: z.string().nullable(),
	/** @type int — Region ID */
	region_id: numstr.nullable(),

	// ── Contact info ──
	/** @type string — Phone number */
	phone: z.string().nullable(),
	/** @type string — Fax number */
	fax: z.string().nullable(),
	/** @type string — Email address */
	email: z.string().nullable(),
	/** @type string — Webpage URL */
	url: z.string().nullable(),
	/** @type int — 1 if company email in unsubscribe list */
	no_email: numstr.nullable(),
	/** @type object — Social networks (key → value map) */
	socialnetworks: z.record(z.string(), z.string()).nullable(),

	// ── Social media URLs (from CommonSocialNetworks trait) ──
	/** @type string — Facebook URL */
	facebook_url: z.string().nullable(),
	/** @type string — Twitter URL */
	twitter_url: z.string().nullable(),
	/** @type string — LinkedIn URL */
	linkedin_url: z.string().nullable(),
	/** @type string — Instagram URL */
	instagram_url: z.string().nullable(),
	/** @type string — YouTube URL */
	youtube_url: z.string().nullable(),
	/** @type string — GitHub URL */
	github_url: z.string().nullable(),

	// ── Barcode ──
	/** @type string — Barcode value */
	barcode: z.string().nullable(),
	/** @type int — Barcode type ID (fk_barcode_type) */
	barcode_type: numstr.nullable(),
	/** @type string — Barcode type coder */
	barcode_type_coder: z.string().nullable(),

	// ── Legal identification ──
	/** @type string — Professional ID 1 (Ex: Siren in France) */
	idprof1: z.string().nullable(),
	/** @type string — (deprecated, use idprof1) */
	siren: z.string().nullable(),
	/** @type string — Professional ID 2 (Ex: Siret in France) */
	idprof2: z.string().nullable(),
	/** @type string — (deprecated, use idprof2) */
	siret: z.string().nullable(),
	/** @type string — Professional ID 3 (Ex: Ape in France) */
	idprof3: z.string().nullable(),
	/** @type string — (deprecated, use idprof3) */
	ape: z.string().nullable(),
	/** @type string — Professional ID 4 */
	idprof4: z.string().nullable(),
	/** @type string — Professional ID 5 */
	idprof5: z.string().nullable(),
	/** @type string — Professional ID 6 */
	idprof6: z.string().nullable(),

	// ── Tax ──
	/** @type int — Subject to VAT (1=yes, 0=no) */
	tva_assuj: numstr.nullable(),
	/** @type string — Intracommunitary VAT ID */
	tva_intra: z.string().nullable(),
	/** @type int — Subject to local tax 1 */
	localtax1_assuj: numstr.nullable(),
	/** @type double(6,3) — Local tax 1 value */
	localtax1_value: numstr.nullable(),
	/** @type int — Subject to local tax 2 */
	localtax2_assuj: numstr.nullable(),
	/** @type double(6,3) — Local tax 2 value */
	localtax2_value: numstr.nullable(),

	// ── Company info ──
	/** @type string — Manager(s) */
	managers: z.string().nullable(),
	/** @type float — Capital */
	capital: numstr.nullable(),
	/** @type int — Type of thirdparty ID */
	typent_id: numstr.nullable(),
	/** @type string — Type of thirdparty code */
	typent_code: z.string().nullable(),

	// ── Discounts & commercial terms ──
	/** @type string — Customer discount percent */
	remise_percent: numstr.nullable(),
	/** @type string — Supplier discount percent */
	remise_supplier_percent: numstr.nullable(),
	/** @type int — Default payment method ID */
	mode_reglement_id: numstr.nullable(),
	/** @type int — Default payment term ID */
	cond_reglement_id: numstr.nullable(),
	/** @type string|float — Deposit percent for payment terms */
	deposit_percent: numstr.nullable(),

	// ── Dates ──
	/** @type int|string — Closing date */
	date_cloture: numstr.nullable(),

	// ── User references ──
	/** @type int — Sales representative ID */
	commercial_id: numstr.nullable(),

	// ── Client / Supplier codes ──
	/** @type string — Client code (e.g. CU2014-003) */
	code_client: z.string().nullable(),
	/** @type string — Supplier code (e.g. SU2014-003) */
	code_fournisseur: z.string().nullable(),
	/** @type string — Accounting code for client (deprecated, use accountancy_code_customer) */
	code_compta_client: z.string().nullable(),
	/** @type string — Accounting code for client (deprecated, use accountancy_code_customer) */
	code_compta: z.string().nullable(),
	/** @type string — Customer accounting code */
	accountancy_code_customer: z.string().nullable(),
	/** @type string — Accounting code for supplier (deprecated, use accountancy_code_supplier) */
	code_compta_fournisseur: z.string().nullable(),
	/** @type string — Supplier accounting code */
	accountancy_code_supplier: z.string().nullable(),
	/** @type string — Product accounting code */
	code_compta_product: z.string().nullable(),
	/** @type string — Accountancy code for sales */
	accountancy_code_sell: z.string().nullable(),
	/** @type string — Accountancy code for purchases */
	accountancy_code_buy: z.string().nullable(),

	// ── Prospect ──
	/** @type int — Prospect status ID */
	stcomm_id: numstr.nullable(),
	/** @type string — Prospect status picto */
	stcomm_picto: z.string().nullable(),
	/** @type string — Prospect status label */
	status_prospect_label: z.string().nullable(),
	/** @type int — Assigned price level */
	price_level: numstr.nullable(),

	// ── Amounts / limits ──
	/** @type string — Outstanding limit */
	outstanding_limit: numstr.nullable(),
	/** @type string — Minimum order amount */
	order_min_amount: numstr.nullable(),
	/** @type string — Minimum supplier order amount */
	supplier_order_min_amount: numstr.nullable(),

	// ── Hierarchy ──
	/** @type int — Parent thirdparty ID */
	parent: numstr.nullable(),

	// ── Locale / Web services ──
	/** @type string — Default language code (e.g. en_US) */
	default_lang: z.string().nullable(),
	/** @type string — Supplier WebServices URL */
	webservices_url: z.string().nullable(),
	/** @type string — Supplier WebServices Key */
	webservices_key: z.string().nullable(),

	// ── Logos ──
	/** @type string — Logo filename */
	logo: z.string().nullable(),
	/** @type string — Logo small filename */
	logo_small: z.string().nullable(),
	/** @type string — Logo mini filename */
	logo_mini: z.string().nullable(),
	/** @type string — Logo squarred filename */
	logo_squarred: z.string().nullable(),
	/** @type string — Logo squarred small filename */
	logo_squarred_small: z.string().nullable(),
	/** @type string — Logo squarred mini filename */
	logo_squarred_mini: z.string().nullable(),

	// ── Multicurrency & warehouse ──
	/** @type int — Multicurrency record ID */
	fk_multicurrency: numstr.nullable(),
	/** @type int — Default warehouse ID */
	fk_warehouse: numstr.nullable(),

	// ── Partnerships / bank ──
	/** @type array — Partnerships list */
	partnerships: z.array(z.record(z.string(), z.unknown())),
	/** @type Account|string — Bank account object */
	bank_account: z.record(z.string(), z.unknown()).nullable(),

	// ── CommonObject serialization (not in CommonObjectSchema) ──
	/** @type int|string — Generic user reference */
	user: numstr.nullable(),
	/** @type string — Origin type string */
	origin: z.string().nullable(),
	/** @type int — Source demand reason ID */
	demand_reason_id: numstr.nullable(),
	/** @type int — Transport mode ID */
	transport_mode_id: numstr.nullable(),
	/** @type int — Shipping method ID */
	shipping_method_id: numstr.nullable(),
	/** @type string — PDF model template name */
	model_pdf: z.string().nullable(),
	/** @type int — Bank account line ID */
	fk_bank: numstr.nullable(),

	// ── Contacts & linked objects ──
	/** @type array — External contacts IDs */
	contacts_ids: z.array(z.record(z.string(), numstr)).nullable(),
	/** @type object — Linked objects map */
	linked_objects: z.record(z.string(), z.unknown()).nullable(),
	/** @type object — Linked objects IDs map */
	linkedObjectsIds: z.record(z.string(), z.record(z.string(), numstr)).nullable(),
})
	.partial()
	.catchall(z.any())

export interface Company extends z.infer<typeof CompanySchema> {}
