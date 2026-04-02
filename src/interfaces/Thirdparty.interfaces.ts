import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Thirdparty schema (Societe) — Dolibarr v22.0.4
 *
 * Source: htdocs/societe/class/societe.class.php (fetch)
 * API: htdocs/societe/class/api_thirdparties.class.php (_cleanObjectDatas)
 *
 * CommonObjectSchema omit: total_ht, total_tva, total_localtax1, total_localtax2, total_ttc
 * (removed by Thirdparty API _cleanObjectDatas)
 *
 * Note: `name` from CommonObjectSchema is the primary identifier for Societe (NOT removed).
 */
export const ThirdpartySchema = CommonObjectSchema.omit({
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
})
	.extend({
		// ── Company identity ──
		/** @type string — Alias name */
		name_alias: z.string().nullable(),
		/** @type string — Address */
		address: z.string().nullable(),
		/** @type string — Zip/postal code */
		zip: z.string().nullable(),
		/** @type string — Town/city */
		town: z.string().nullable(),
		/** @type int — Region ID */
		region_id: z.number().nullable(),
		/** @type string — Phone number */
		phone: z.string().nullable(),
		/** @type string — Mobile phone number */
		phone_mobile: z.string().nullable(),
		/** @type string — Fax number */
		fax: z.string().nullable(),
		/** @type string — Email address */
		email: z.string().nullable(),
		/** @type Record<string,string> — Social networks {network: value} */
		socialnetworks: z.record(z.string(), z.string()).nullable(),
		/** @type string — Website URL */
		url: z.string().nullable(),
		/** @type string — Barcode */
		barcode: z.string().nullable(),

		// ── Legal identification ──
		/** @type string — Professional ID 1 (SIREN in France) */
		idprof1: z.string().nullable(),
		/** @type string — Professional ID 2 (SIRET in France) */
		idprof2: z.string().nullable(),
		/** @type string — Professional ID 3 (NAF in France) */
		idprof3: z.string().nullable(),
		/** @type string — Professional ID 4 (RCS in France) */
		idprof4: z.string().nullable(),
		/** @type string — Professional ID 5 */
		idprof5: z.string().nullable(),
		/** @type string — Professional ID 6 */
		idprof6: z.string().nullable(),

		// ── Tax ──
		/** @type int|string — VAT liable (0=no, 1=yes) */
		tva_assuj: numstr.nullable(),
		/** @type string — Intra-community VAT number */
		tva_intra: z.string().nullable(),
		/** @type int|string — VAT reverse charge (0=no, 1=yes) */
		vat_reverse_charge: numstr.nullable(),
		/** @type int|string — Local tax 1 liable */
		localtax1_assuj: numstr.nullable(),
		/** @type float|string — Local tax 1 value */
		localtax1_value: numstr.nullable(),
		/** @type int|string — Local tax 2 liable */
		localtax2_assuj: numstr.nullable(),
		/** @type float|string — Local tax 2 value */
		localtax2_value: numstr.nullable(),

		// ── Company info ──
		/** @type string — Managers/directors */
		managers: z.string().nullable(),
		/** @type float|string — Capital amount */
		capital: numstr.nullable(),
		/** @type int — Company type ID (c_typent) */
		typent_id: z.number().nullable(),
		/** @type string — Company type code */
		typent_code: z.string().nullable(),
		/** @type int — Staff range ID (c_effectif) */
		effectif_id: z.number().nullable(),
		/** @type string — Staff range label */
		effectif: z.string().nullable(),
		/** @type int|string — Legal form code (c_forme_juridique) */
		forme_juridique_code: numstr.nullable(),
		/** @type string — Legal form label */
		forme_juridique: z.string().nullable(),

		// ── Commercial terms ──
		/** @type string — Prospect level (PL_NONE, PL_LOW, PL_MEDIUM, PL_HIGH) */
		fk_prospectlevel: z.string().nullable(),
		/** @type float|string — Customer discount percent */
		remise_percent: numstr.nullable(),
		/** @type float|string — Supplier discount percent */
		remise_supplier_percent: numstr.nullable(),
		/** @type int — Customer payment mode ID */
		mode_reglement_id: z.number().nullable(),
		/** @type int — Customer payment condition ID */
		cond_reglement_id: z.number().nullable(),
		/** @type float|string — Deposit percent */
		deposit_percent: numstr.nullable(),
		/** @type int — Transport mode ID */
		transport_mode_id: z.number().nullable(),
		/** @type int — Supplier payment mode ID */
		mode_reglement_supplier_id: z.number().nullable(),
		/** @type int — Supplier payment condition ID */
		cond_reglement_supplier_id: z.number().nullable(),
		/** @type int — Supplier transport mode ID */
		transport_mode_supplier_id: z.number().nullable(),
		/** @type int — Shipping method ID */
		shipping_method_id: z.number().nullable(),

		// ── Client / Supplier flags ──
		/** @type int|string — Client type (0=none, 1=customer, 2=prospect, 3=customer+prospect) */
		client: numstr.nullable(),
		/** @type int|string — Prospect flag (deprecated, use client) */
		prospect: numstr.nullable(),
		/** @type int|string — Supplier flag (0=no, 1=yes) */
		fournisseur: numstr.nullable(),

		// ── Codes ──
		/** @type string — Customer code */
		code_client: z.string().nullable(),
		/** @type string — Supplier code */
		code_fournisseur: z.string().nullable(),
		/** @type string — Customer accounting code */
		code_compta_client: z.string().nullable(),
		/** @type string — Customer general accounting code */
		accountancy_code_customer_general: z.string().nullable(),
		/** @type string — Supplier accounting code */
		code_compta_fournisseur: z.string().nullable(),
		/** @type string — Supplier general accounting code */
		accountancy_code_supplier_general: z.string().nullable(),
		/** @type string — Purchase accounting code */
		accountancy_code_buy: z.string().nullable(),
		/** @type string — Sales accounting code */
		accountancy_code_sell: z.string().nullable(),

		// ── Prospect status ──
		/** @type int — Prospect commercial status ID */
		stcomm_id: z.number().nullable(),
		/** @type string — Prospect status picto */
		stcomm_picto: z.string().nullable(),
		/** @type string — Prospect status label */
		status_prospect_label: z.string().nullable(),

		// ── Pricing ──
		/** @type int — Price level for multi-prices */
		price_level: z.number().nullable(),
		/** @type float|string — Outstanding invoice limit */
		outstanding_limit: numstr.nullable(),
		/** @type float|string — Minimum order amount (customer) */
		order_min_amount: numstr.nullable(),
		/** @type float|string — Minimum order amount (supplier) */
		supplier_order_min_amount: numstr.nullable(),

		// ── Hierarchy ──
		/** @type int — Parent thirdparty ID */
		parent: z.number().nullable(),

		// ── Locale & Web ──
		/** @type string — Default language code (e.g. fr_FR) */
		default_lang: z.string().nullable(),
		/** @type string — Web services URL */
		webservices_url: z.string().nullable(),
		/** @type string — Web services key */
		webservices_key: z.string().nullable(),

		// ── Logo ──
		/** @type string — Logo filename */
		logo: z.string().nullable(),
		/** @type string — Square logo filename */
		logo_squarred: z.string().nullable(),

		// ── Warehouse ──
		/** @type int — Default warehouse ID */
		fk_warehouse: z.number().nullable(),

		// ── Incoterms ──
		/** @type int — Incoterm record ID */
		fk_incoterms: z.number().nullable(),
		/** @type string — Incoterm location */
		location_incoterms: z.string().nullable(),
		/** @type string — Incoterm label (from join) */
		label_incoterms: z.string().nullable(),

		// ── Multicurrency ──
		/** @type int — Multicurrency record ID */
		fk_multicurrency: z.number().nullable(),

		// ── Discounts (set by API _fetch) ──
		/** @type float|string — Absolute discount available */
		absolute_discount: numstr.nullable(),
		/** @type float|string — Credit note discount available */
		absolute_creditnote: numstr.nullable(),

		// ── Mailing (conditional on module) ──
		/** @type int — No email flag (0=allow, 1=block) */
		no_email: z.number().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Thirdparty extends z.infer<typeof ThirdpartySchema> {}
