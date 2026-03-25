import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Partnerships", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list partnerships", async () => {
		const response = await api.partnerships.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list partnerships with parameters", async () => {
		const response = await api.partnerships.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a partnership", async () => {
		const response = await api.partnerships.create({ fk_soc: "1", fk_type: "1" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a partnership by ID", async () => {
		const response = await api.partnerships.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a partnership", async () => {
		const response = await api.partnerships.update(1, { reason_decline_or_cancel: "Test" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a partnership", async () => {
		const response = await api.partnerships.delete(1)
		expect(response).toEqual({ data: "test" })
	})
})
