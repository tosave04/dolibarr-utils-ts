import { z } from "zod/v4"
import { numstr } from "./CommonObject.interfaces"

/**
 * Schema for payment gateway account (SocieteAccount).
 * Endpoint: GET /thirdparties/{id}/gateways
 */
export const GatewaySchema = z
	.object({
		/** @type int — Account ID */
		id: numstr.nullable(),
		/** @type int — Thirdparty ID */
		fk_soc: numstr.nullable(),
		/** @type string — Key account identifier (e.g. Stripe customer ID) */
		key_account: z.string().nullable(),
		/** @type string — Site/platform key (e.g. "stripe") */
		site: z.string().nullable(),
		/** @type string — Creation date */
		date_creation: z.string().nullable(),
		/** @type string — Last modification timestamp */
		tms: z.string().nullable(),
	})
	.partial()
	.catchall(z.any())

export interface Gateway extends z.infer<typeof GatewaySchema> {}
