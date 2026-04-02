import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Zod schema for Dolibarr Ticket object.
 *
 * Based on htdocs/ticket/class/ticket.class.php — Ticket::fetch()
 * and htdocs/ticket/class/api_tickets.class.php — _cleanObjectDatas()
 *
 * Ticket API removes: ref_ext, statut, note_public, note_private, contact_id,
 * country_id, country_code, fk_account, canvas, total_*, multicurrency_*,
 * name, lastname, firstname, civility_id
 */
export const TicketSchema = CommonObjectSchema.omit({
	ref_ext: true,
	statut: true,
	note_public: true,
	note_private: true,
	contact_id: true,
	country_id: true,
	country_code: true,
	fk_account: true,
	canvas: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	multicurrency_code: true,
	multicurrency_tx: true,
	multicurrency_total_ht: true,
	multicurrency_total_tva: true,
	multicurrency_total_ttc: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
})
	.extend({
		// ── Ticket identifiers ──
		/** @type string — Tracking ID (unique public reference) */
		track_id: z.string().nullable(),
		/** @type int|string — Thirdparty ID (fk_soc) */
		fk_soc: numstr.nullable(),
		/** @type int|string — Thirdparty ID (alias) */
		socid: numstr.nullable(),
		/** @type int|string — Contract ID (fk_contract) */
		fk_contract: numstr.nullable(),

		// ── Ticket info ──
		/** @type string — Origin email address */
		origin_email: z.string().nullable(),
		/** @type string — Origin reply-to email */
		origin_replyto: z.string().nullable(),
		/** @type string — Origin email references header */
		origin_references: z.string().nullable(),
		/** @type int|string — Creator user ID */
		fk_user_create: numstr.nullable(),
		/** @type int|string — Assigned user ID */
		fk_user_assign: numstr.nullable(),
		/** @type string — Assigned user name (API-added) */
		fk_user_assign_string: z.string().nullable(),
		/** @type string — Ticket subject */
		subject: z.string().nullable(),
		/** @type string — Ticket message content */
		message: z.string().nullable(),
		/** @type int|string — Status (fk_statut: 0=unread, 1=read, 3=answered, 5=assigned, 6=in-progress, 8=closed, 9=deleted) */
		fk_statut: numstr.nullable(),
		/** @type int|string — Resolution code */
		resolution: numstr.nullable(),
		/** @type int|string — Progress percentage */
		progress: numstr.nullable(),
		/** @type string — Timing info */
		timing: z.string().nullable(),

		// ── Ticket dictionary references ──
		/** @type string — Ticket type code */
		type_code: z.string().nullable(),
		/** @type string — Ticket category code */
		category_code: z.string().nullable(),
		/** @type string — Ticket severity code */
		severity_code: z.string().nullable(),
		/** @type string — Ticket type label (from join) */
		type_label: z.string().nullable(),
		/** @type string — Ticket category label (from join) */
		category_label: z.string().nullable(),
		/** @type string — Ticket severity label (from join) */
		severity_label: z.string().nullable(),

		// ── Email & IP ──
		/** @type string — Email message ID header */
		email_msgid: z.string().nullable(),
		/** @type int|string — Email date (timestamp) */
		email_date: numstr.nullable(),
		/** @type string — Creator IP address */
		ip: z.string().nullable(),
		/** @type int|string — Notify thirdparty at creation (0=no, 1=yes) */
		notify_tiers_at_create: numstr.nullable(),

		// ── Dates ──
		/** @type int|string — Creation date (timestamp) */
		datec: numstr.nullable(),
		/** @type int|string — First read date (timestamp) */
		date_read: numstr.nullable(),
		/** @type int|string — Last message sent date (timestamp) */
		date_last_msg_sent: numstr.nullable(),
		/** @type int|string — Close date (timestamp) */
		date_close: numstr.nullable(),
		/** @type int|string — Last modification timestamp */
		tms: numstr.nullable(),

		// ── Extra ──
		/** @type Record<string,unknown> — Extra parameters (JSON decoded) */
		extraparams: z.record(z.string(), z.unknown()).nullable(),
		/** @type object[] — Ticket lines */
		lines: z.array(z.record(z.string(), z.unknown())).nullable(),
		/** @type object[] — Ticket messages (API-added) */
		messages: z.array(z.record(z.string(), z.unknown())).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Ticket extends z.infer<typeof TicketSchema> {}
