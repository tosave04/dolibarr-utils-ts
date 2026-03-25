import { DolibarrApi } from "../DolibarrApi.class.js"

export function accountancy(this: DolibarrApi): ReturnType<typeof accountancyTypes> {
	const exportData = (parameters?: AccountancyExportParameters, init?: RequestInit) =>
		this.get<string>("accountancy/exportdata", parameters, init)

	return { exportData }
}

export type AccountancyExportParameters = {
	period?: number
	date_min?: string
	date_max?: string
	format?: string
	lettering?: number
	alreadyexport?: number
	notnotifiedasexport?: number
}

export declare function accountancyTypes(this: DolibarrApi): {
	/**
	 * Export accountancy data
	 * @param	number	parameters.period				Period
	 * @param	string	parameters.date_min				Min date (YYYYMMDD)
	 * @param	string	parameters.date_max				Max date (YYYYMMDD)
	 * @param	string	parameters.format				Export format
	 * @param	number	parameters.lettering			Lettering
	 * @param	number	parameters.alreadyexport			Already exported flag
	 * @param	number	parameters.notnotifiedasexport	Not notified as export flag
	 * @return	Promise<string>							Export file content
	 */
	exportData: (parameters?: AccountancyExportParameters | undefined, init?: RequestInit) => Promise<string>
}
