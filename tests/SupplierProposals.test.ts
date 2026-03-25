import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Supplier Proposals", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list supplier proposals", async () => {
		const response = await api.supplierproposals.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list supplier proposals with parameters", async () => {
		const response = await api.supplierproposals.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a supplier proposal", async () => {
		const response = await api.supplierproposals.create({ socid: "1" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a supplier proposal", async () => {
		const response = await api.supplierproposals.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a supplier proposal by id", async () => {
		const response = await api.supplierproposals.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a supplier proposal", async () => {
		const response = await api.supplierproposals.update(1, { socid: "2" })
		expect(response).toEqual({ data: "test" })
	})
})
