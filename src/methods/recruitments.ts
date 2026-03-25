import { DolibarrApi } from "../DolibarrApi.class.js"
import type { JobPosition, Candidature } from "../interfaces/Recruitment.interfaces.js"

export function recruitments(this: DolibarrApi): ReturnType<typeof recruitmentsTypes> {
	// Job positions
	const listJobPositions = (parameters?: RecruitmentsListParameters, init?: RequestInit) =>
		this.get<JobPosition[]>("recruitments/jobposition", parameters, init)

	const createJobPosition = (data: Partial<JobPosition>, init?: RequestInit) =>
		this.post<number>("recruitments/jobposition", data, init)

	const getJobPositionById = (id: number, init?: RequestInit) =>
		this.get<JobPosition>(`recruitments/jobposition/${id}`, undefined, init)

	const updateJobPosition = (id: number, data: Partial<JobPosition>, init?: RequestInit) =>
		this.put<JobPosition>(`recruitments/jobposition/${id}`, data, init)

	const deleteJobPosition = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`recruitments/jobposition/${id}`, undefined, init)

	// Candidatures
	const listCandidatures = (parameters?: RecruitmentsListParameters, init?: RequestInit) =>
		this.get<Candidature[]>("recruitments/candidature", parameters, init)

	const createCandidature = (data: Partial<Candidature>, init?: RequestInit) =>
		this.post<number>("recruitments/candidature", data, init)

	const getCandidatureById = (id: number, init?: RequestInit) =>
		this.get<Candidature>(`recruitments/candidature/${id}`, undefined, init)

	const updateCandidature = (id: number, data: Partial<Candidature>, init?: RequestInit) =>
		this.put<Candidature>(`recruitments/candidature/${id}`, data, init)

	const deleteCandidature = (id: number, init?: RequestInit) =>
		this.delete<{ success: { code: number; message: string } }>(`recruitments/candidature/${id}`, undefined, init)

	return {
		listJobPositions,
		createJobPosition,
		getJobPositionById,
		updateJobPosition,
		deleteJobPosition,
		listCandidatures,
		createCandidature,
		getCandidatureById,
		updateCandidature,
		deleteCandidature,
	}
}

export type RecruitmentsListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

export declare function recruitmentsTypes(this: DolibarrApi): {
	/**
	 * List job positions
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<JobPosition[]>
	 */
	listJobPositions: (parameters?: RecruitmentsListParameters | undefined, init?: RequestInit) => Promise<JobPosition[]>

	/**
	 * Create job position
	 * @param	Partial<JobPosition>	data	Request data
	 * @return	Promise<number>					ID of job position
	 */
	createJobPosition: (data: Partial<JobPosition>, init?: RequestInit) => Promise<number>

	/**
	 * Get job position by ID
	 * @param	number	id	ID of job position
	 * @return	Promise<JobPosition>
	 */
	getJobPositionById: (id: number, init?: RequestInit) => Promise<JobPosition>

	/**
	 * Update job position
	 * @param	number				id		ID of job position
	 * @param	Partial<JobPosition>	data	Data
	 * @return	Promise<JobPosition>
	 */
	updateJobPosition: (id: number, data: Partial<JobPosition>, init?: RequestInit) => Promise<JobPosition>

	/**
	 * Delete job position
	 * @param	number	id	ID of job position
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteJobPosition: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>

	/**
	 * List candidatures
	 * @param	string	parameters.sortfield	Sort field
	 * @param	string	parameters.sortorder	Sort order
	 * @param	number	parameters.limit		Limit for list
	 * @param	number	parameters.page			Page number
	 * @param	string	parameters.sqlfilters	SQL filters
	 * @return	Promise<Candidature[]>
	 */
	listCandidatures: (parameters?: RecruitmentsListParameters | undefined, init?: RequestInit) => Promise<Candidature[]>

	/**
	 * Create candidature
	 * @param	Partial<Candidature>	data	Request data
	 * @return	Promise<number>					ID of candidature
	 */
	createCandidature: (data: Partial<Candidature>, init?: RequestInit) => Promise<number>

	/**
	 * Get candidature by ID
	 * @param	number	id	ID of candidature
	 * @return	Promise<Candidature>
	 */
	getCandidatureById: (id: number, init?: RequestInit) => Promise<Candidature>

	/**
	 * Update candidature
	 * @param	number				id		ID of candidature
	 * @param	Partial<Candidature>	data	Data
	 * @return	Promise<Candidature>
	 */
	updateCandidature: (id: number, data: Partial<Candidature>, init?: RequestInit) => Promise<Candidature>

	/**
	 * Delete candidature
	 * @param	number	id	ID of candidature
	 * @return	Promise<{ success: { code: number; message: string } }>
	 */
	deleteCandidature: (id: number, init?: RequestInit) => Promise<{ success: { code: number; message: string } }>
}
