import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Zapier", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list zapier hooks", async () => {
		const response = await api.zapier.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list zapier hooks with parameters", async () => {
		const response = await api.zapier.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a zapier hook by ID", async () => {
		const response = await api.zapier.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should create a zapier hook", async () => {
		const response = await api.zapier.create({ url: "https://hooks.zapier.com/test" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a zapier hook", async () => {
		const response = await api.zapier.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get modules choices", async () => {
		const response = await api.zapier.getModulesChoices()
		expect(response).toEqual({ data: "test" })
	})
})
