import { z } from "zod/v4"

/**
 * Sub-schema for linked objects IDs returned by fetchObjectLinked().
 *
 * Maps object type → Record<sourceId, targetId>.
 * The keys are Dolibarr element types, values are ID→ID mappings.
 *
 * @see CommonObject::fetchObjectLinked() in commonobject.class.php
 */
export const LinkedObjectsIdsSchema = z
	.object({
		/** @type Record<string, string> — Linked proposal IDs (sourceId → targetId) */
		propal: z.record(z.string(), z.string()),
		/** @type Record<string, string> — Linked order IDs (sourceId → targetId) */
		commande: z.record(z.string(), z.string()),
		/** @type Record<string, string> — Linked invoice IDs (sourceId → targetId) */
		facture: z.record(z.string(), z.string()),
		/** @type Record<string, string> — Linked shipment IDs (sourceId → targetId) */
		shipping: z.record(z.string(), z.string()),
	})
	.partial()
	.catchall(z.any())

export interface LinkedObjectsIds extends z.infer<typeof LinkedObjectsIdsSchema> {}
