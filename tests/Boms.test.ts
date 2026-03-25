import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Boms", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list boms", async () => {
		const response = await api.boms.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list boms with parameters", async () => {
		const response = await api.boms.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a bom", async () => {
		const response = await api.boms.create({ label: "Test BOM" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a bom", async () => {
		const response = await api.boms.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a bom by id", async () => {
		const response = await api.boms.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a bom", async () => {
		const response = await api.boms.update(1, { label: "Updated BOM" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get lines of a bom", async () => {
		const response = await api.boms.getLines(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a line to a bom", async () => {
		const response = await api.boms.addLine(1, { fk_product: 1, qty: 5 })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a line of a bom", async () => {
		const response = await api.boms.updateLine(1, 2, { qty: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a line of a bom", async () => {
		const response = await api.boms.deleteLine(1, 2)
		expect(response).toEqual({ data: "test" })
	})
})
