import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Recruitments", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	// Job Positions

	it("should list job positions", async () => {
		const response = await api.recruitments.listJobPositions()
		expect(response).toEqual({ data: "test" })
	})

	it("should list job positions with parameters", async () => {
		const response = await api.recruitments.listJobPositions({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a job position", async () => {
		const response = await api.recruitments.createJobPosition({ label: "Developer" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a job position by ID", async () => {
		const response = await api.recruitments.getJobPositionById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a job position", async () => {
		const response = await api.recruitments.updateJobPosition(1, { label: "Senior Developer" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a job position", async () => {
		const response = await api.recruitments.deleteJobPosition(1)
		expect(response).toEqual({ data: "test" })
	})

	// Candidatures

	it("should list candidatures", async () => {
		const response = await api.recruitments.listCandidatures()
		expect(response).toEqual({ data: "test" })
	})

	it("should list candidatures with parameters", async () => {
		const response = await api.recruitments.listCandidatures({ sortfield: "t.rowid", sortorder: "DESC" })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a candidature", async () => {
		const response = await api.recruitments.createCandidature({ lastname: "Doe", firstname: "John" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a candidature by ID", async () => {
		const response = await api.recruitments.getCandidatureById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a candidature", async () => {
		const response = await api.recruitments.updateCandidature(1, { email: "john@test.com" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a candidature", async () => {
		const response = await api.recruitments.deleteCandidature(1)
		expect(response).toEqual({ data: "test" })
	})
})
