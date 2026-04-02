import { z } from "zod/v4"
import { CommonObjectSchema, numstr } from "./CommonObject.interfaces.js"

/**
 * Sub-schema for user/contact entries in userassigned / socpeopleassigned.
 *
 * @see ActionComm::fetchResources() in actioncomm.class.php
 */
const AssignedEntrySchema = z
	.object({
		/** @type int — User or contact ID */
		id: numstr,
		/** @type int<0,1> — Mandatory flag */
		mandatory: numstr,
		/** @type int — Answer status */
		answer_status: numstr,
		/** @type int<0,1> — Transparency (0=available, 1=busy) */
		transparency: numstr,
	})
	.partial()
	.catchall(z.any())

/**
 * Schema for Dolibarr Agenda Event objects (ActionComm).
 *
 * Extends CommonObjectSchema with ActionComm-specific fields from
 * `htdocs/comm/action/class/actioncomm.class.php` (Dolibarr v22.0.4).
 *
 * Fields removed by `AgendaEvents._cleanObjectDatas()` in `api_agendaevents.class.php`
 * are omitted from CommonObjectSchema before extending.
 *
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/comm/action/class/actioncomm.class.php
 * @see https://github.com/Dolibarr/dolibarr/blob/22.0.4/htdocs/comm/action/class/api_agendaevents.class.php
 */
export const AgendaEventSchema = CommonObjectSchema.omit({
	// Removed by AgendaEvents._cleanObjectDatas()
	ref_ext: true,
	statut: true,
	contact_id: true,
	origin_id: true,
	country_id: true,
	country_code: true,
	state_id: true,
	canvas: true,
	total_ht: true,
	total_tva: true,
	total_localtax1: true,
	total_localtax2: true,
	total_ttc: true,
	fk_account: true,
	name: true,
	lastname: true,
	firstname: true,
	civility_id: true,
})
	.extend({
		// ── Event type (from llx_c_actioncomm) ──
		/** @type int — Action type ID (fk_action) */
		type_id: numstr.nullable(),
		/** @type string — Calendar type ('system', 'systemauto', 'module', ...) */
		type: z.string().nullable(),
		/** @type string — Action type code (e.g. 'AC_OTH_AUTO') */
		type_code: z.string().nullable(),
		/** @type string — Action type label */
		type_label: z.string().nullable(),
		/** @type string — Action type color (hex) */
		type_color: z.string().nullable(),
		/** @type string — Action type picto */
		type_picto: z.string().nullable(),
		/** @type string — Free code to identify action (e.g. AC_TRIGGERNAME) */
		code: z.string().nullable(),

		// ── Event info ──
		/** @type string — Event label */
		label: z.string().nullable(),
		/** @type string — Event location */
		location: z.string().nullable(),
		/** @type int — Transparency (0=available, 1=busy, 2=busy-refused) */
		transparency: numstr.nullable(),
		/** @type int — Priority (0 by default) */
		priority: numstr.nullable(),
		/** @type int — 1=Full day event */
		fulldayevent: numstr.nullable(),
		/** @type int — Punctual flag */
		ponctuel: numstr.nullable(),
		/** @type int<-1,100> — Completion percentage */
		percentage: numstr.nullable(),
		/** @type int — If event is paid */
		event_paid: numstr.nullable(),
		/** @type string — IP address */
		ip: z.string().nullable(),

		// ── Dates ──
		/** @type int — Creation date timestamp */
		datec: numstr.nullable(),
		/** @type int — Modification date timestamp */
		datem: numstr.nullable(),
		/** @type int — Start date timestamp */
		datep: numstr.nullable(),
		/** @type int — End date timestamp */
		datef: numstr.nullable(),
		/** @type int — End date alias (datep2) */
		datep2: numstr.nullable(),
		/** @type int — Start date adjusted for calendar view */
		date_start_in_calendar: numstr.nullable(),
		/** @type int — End date adjusted for calendar view */
		date_end_in_calendar: numstr.nullable(),
		/** @type int — Duration in seconds (deprecated, use datef - datep) */
		durationp: z.number().nullable(),
		/** @type int — Duration (duree) */
		duree: numstr.nullable(),

		// ── Users ──
		/** @type int — Author user ID (fk_user_author) */
		authorid: numstr.nullable(),
		/** @type int — Modifier user ID (fk_user_mod) */
		usermodid: numstr.nullable(),
		/** @type int — Owner user ID (fk_user_action) */
		userownerid: numstr.nullable(),
		/** @type Record<userId, AssignedEntry> — Assigned users */
		userassigned: z.record(z.string(), AssignedEntrySchema),
		/** @type Record<contactId, AssignedEntry> — Assigned contacts */
		socpeopleassigned: z.record(z.string(), AssignedEntrySchema),
		/** @type int[] — Other assigned (non-user, non-contact) */
		otherassigned: z.array(z.number()),
		/** @type Array<ActionCommReminder> — Reminders (populated by loadReminders) */
		reminders: z.array(z.record(z.string(), z.unknown())),

		// ── Links ──
		/** @type int — Thirdparty ID linked to action */
		socid: z.number().nullable(),
		/** @type int — Linked object ID (fk_element alias for API) */
		elementid: numstr.nullable(),
		/** @type string — Linked object type (e.g. 'invoice', 'order') */
		elementtype: z.string().nullable(),
		/** @type int — Calendar ID (bookcal module) */
		fk_bookcal_calendar: z.number().nullable(),

		// ── Calendar export ──
		/** @type string — iCal calendar name */
		icalname: z.string().nullable(),
		/** @type string — iCal calendar color (hex) */
		icalcolor: z.string().nullable(),
		/** @type string — Extra parameters */
		extraparams: z.string().nullable(),

		// ── Email ──
		/** @type string — Email message ID */
		email_msgid: z.string().nullable(),
		/** @type string — Email from */
		email_from: z.string().nullable(),
		/** @type string — Email sender */
		email_sender: z.string().nullable(),
		/** @type string — Email to */
		email_to: z.string().nullable(),
		/** @type string — Email CC */
		email_tocc: z.string().nullable(),
		/** @type string — Email BCC */
		email_tobcc: z.string().nullable(),
		/** @type string — Email subject */
		email_subject: z.string().nullable(),
		/** @type string — Errors-To header */
		errors_to: z.string().nullable(),

		// ── Voting / Recurrence ──
		/** @type int — Number of votes */
		num_vote: z.number().nullable(),
		/** @type string — Recurrence ID (YYYYMMDDHHMMSS shared by series) */
		recurid: z.string().nullable(),
		/** @type string — Recurrence rule */
		recurrule: z.string().nullable(),
		/** @type int|string — Recurrence end date */
		recurdateend: numstr.nullable(),
		/** @type int — Phone call duration in seconds */
		calling_duration: z.number().nullable(),

		// ── Linked objects (populated by fetchObjectLinked in API) ──
		/** @type Record<objectType, Record<id, id>> — Linked objects IDs */
		linkedObjectsIds: z.record(z.string(), z.record(z.string(), numstr)).nullable(),
	})
	.partial()
	.catchall(z.any())

export interface AgendaEvent extends z.infer<typeof AgendaEventSchema> {}
