import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Receptions", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list receptions", async () => {
		const response = await api.receptions.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list receptions with parameters", async () => {
		const response = await api.receptions.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a reception", async () => {
		const response = await api.receptions.create({ socid: 1, origin_id: 1, origin_type: "supplier_order" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a reception", async () => {
		const response = await api.receptions.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a reception by id", async () => {
		const response = await api.receptions.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a reception", async () => {
		const response = await api.receptions.update(1, { tracking_number: "TRACK123" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a line of a reception", async () => {
		const response = await api.receptions.deleteLine(1, 2)
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a reception", async () => {
		const response = await api.receptions.validate(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should close a reception", async () => {
		const response = await api.receptions.close(1)
		expect(response).toEqual({ data: "test" })
	})
})
