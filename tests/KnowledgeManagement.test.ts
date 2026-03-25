import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Knowledge Management", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list knowledge records", async () => {
		const response = await api.knowledgemanagement.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list knowledge records with parameters", async () => {
		const response = await api.knowledgemanagement.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a knowledge record", async () => {
		const response = await api.knowledgemanagement.create({ question: "How?", answer: "Like this" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a knowledge record by ID", async () => {
		const response = await api.knowledgemanagement.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a knowledge record", async () => {
		const response = await api.knowledgemanagement.update(1, { answer: "Updated answer" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a knowledge record", async () => {
		const response = await api.knowledgemanagement.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get categories of a knowledge record", async () => {
		const response = await api.knowledgemanagement.getCategories(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a knowledge record", async () => {
		const response = await api.knowledgemanagement.validate(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should cancel a knowledge record", async () => {
		const response = await api.knowledgemanagement.cancel(1)
		expect(response).toEqual({ data: "test" })
	})
})
