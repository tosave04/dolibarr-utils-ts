import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("MultiCurrencies", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list multicurrencies", async () => {
		const response = await api.multicurrencies.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list multicurrencies with parameters", async () => {
		const response = await api.multicurrencies.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a multicurrency", async () => {
		const response = await api.multicurrencies.create({ code: "USD", name: "US Dollar" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a multicurrency", async () => {
		const response = await api.multicurrencies.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a multicurrency by id", async () => {
		const response = await api.multicurrencies.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a multicurrency", async () => {
		const response = await api.multicurrencies.update(1, { name: "Updated USD" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a multicurrency by code", async () => {
		const response = await api.multicurrencies.getByCode("EUR")
		expect(response).toEqual({ data: "test" })
	})

	it("should get rates of a multicurrency", async () => {
		const response = await api.multicurrencies.getRates(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update rate of a multicurrency", async () => {
		const response = await api.multicurrencies.updateRate(1, { rate: 1.12 })
		expect(response).toEqual({ data: "test" })
	})
})
