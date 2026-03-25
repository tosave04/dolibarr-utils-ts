import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Mos", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list mos", async () => {
		const response = await api.mos.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list mos with parameters", async () => {
		const response = await api.mos.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a mo", async () => {
		const response = await api.mos.create({ label: "Test MO" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a mo", async () => {
		const response = await api.mos.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a mo by id", async () => {
		const response = await api.mos.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a mo", async () => {
		const response = await api.mos.update(1, { label: "Updated MO" })
		expect(response).toEqual({ data: "test" })
	})

	it("should produce and consume all", async () => {
		const response = await api.mos.produceAndConsumeAll(1, {
			inventorylabel: "test",
			inventorycode: "INV001",
			autoclose: 1,
			arraytoconsume: [{ objectid: 1, qty: 5, fk_warehouse: 1 }],
			arraytoproduce: [{ objectid: 2, qty: 1, fk_warehouse: 1 }],
		})
		expect(response).toEqual({ data: "test" })
	})

	it("should produce and consume", async () => {
		const response = await api.mos.produceAndConsume(1, {
			inventorylabel: "test",
			inventorycode: "INV002",
		})
		expect(response).toEqual({ data: "test" })
	})
})
