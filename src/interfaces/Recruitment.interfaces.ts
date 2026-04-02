import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for a recruitment job position (`RecruitmentJobPosition`).
 *
 * Extends `CommonObjectSchema`. The API `_cleanObjectDatas` in
 * `api_recruitments.class.php` calls parent then unsets: `rowid`, `canvas`.
 * These use `fetchCommon`/`createCommon` based on the `$fields` definition.
 *
 * Properties sourced from:
 * - `htdocs/recruitment/class/recruitmentjobposition.class.php` (Dolibarr v22.0.4)
 * - `htdocs/recruitment/class/api_recruitments.class.php` (`_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/recruitment/class/recruitmentjobposition.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/recruitment/class/api_recruitments.class.php
 */
export const JobPositionSchema = CommonObjectSchema.extend({
	// ── Job position info ──
	/** @type string — Job label */
	label: z.string().nullable(),
	/** @type int — Number of employees expected */
	qty: z.number().nullable(),
	/** @type string — HTML description */
	description: z.string().nullable(),
	/** @type int|string — Expected date */
	date_planned: numstr.nullable(),
	/** @type string — Suggested remuneration */
	remuneration_suggested: z.string().nullable(),

	// ── Links ──
	/** @type int — Thirdparty ID (workplace) */
	fk_soc: z.number().nullable(),
	/** @type int — Establishment ID */
	fk_establishment: z.number().nullable(),
	/** @type int — Recruiter user ID */
	fk_user_recruiter: z.number().nullable(),
	/** @type string — Recruiter email */
	email_recruiter: z.string().nullable(),
	/** @type int — Supervisor (future manager) user ID */
	fk_user_supervisor: z.number().nullable(),
})
	.partial()
	.catchall(z.any())

export interface JobPosition extends z.infer<typeof JobPositionSchema> {}

/**
 * Zod schema for a recruitment candidature (`RecruitmentCandidature`).
 *
 * Extends `CommonObjectSchema`. Uses `CommonPeople` trait for name fields.
 * The API `_cleanObjectDatas` in `api_recruitments.class.php` calls parent
 * then unsets: `rowid`, `canvas`.
 *
 * Properties sourced from:
 * - `htdocs/recruitment/class/recruitmentcandidature.class.php` (Dolibarr v22.0.4)
 * - `htdocs/recruitment/class/api_recruitments.class.php` (`_cleanObjectDatas`)
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/recruitment/class/recruitmentcandidature.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/recruitment/class/api_recruitments.class.php
 */
export const CandidatureSchema = CommonObjectSchema.extend({
	// ── Candidature info ──
	/** @type int — Related job position ID */
	fk_recruitmentjobposition: z.number().nullable(),
	/** @type string — HTML description */
	description: z.string().nullable(),

	// ── Person ──
	/** @type string — Email address */
	email: z.string().nullable(),
	/** @type string — Phone number */
	phone: z.string().nullable(),
	/** @type int|string — Date of birth */
	date_birth: numstr.nullable(),

	// ── Email tracking ──
	/** @type string — Email message ID */
	email_msgid: z.string().nullable(),
	/** @type int|string — Email date */
	email_date: numstr.nullable(),

	// ── Remuneration ──
	/** @type int|string — Requested remuneration */
	remuneration_requested: numstr.nullable(),
	/** @type int|string — Proposed remuneration */
	remuneration_proposed: numstr.nullable(),

	// ── User link ──
	/** @type int — Linked employee user ID */
	fk_user: z.number().nullable(),

	// ── Misc ──
	/** @type string — IP address used for creation (public submission) */
	ip: z.string().nullable(),
})
	.partial()
	.catchall(z.any())

export interface Candidature extends z.infer<typeof CandidatureSchema> {}
