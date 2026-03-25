import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Dolibarr Contracts", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list contracts", async () => {
		const response = await api.contracts.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a contract", async () => {
		const response = await api.contracts.create({ socid: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a contract", async () => {
		const response = await api.contracts.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a contract by id", async () => {
		const response = await api.contracts.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a contract", async () => {
		const response = await api.contracts.update(1, { note_public: "Updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get lines of a contract", async () => {
		const response = await api.contracts.getLines(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a line to a contract", async () => {
		const response = await api.contracts.addLine(1, { qty: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a line of a contract", async () => {
		const response = await api.contracts.updateLine(1, 1, { qty: 2 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a line from a contract", async () => {
		const response = await api.contracts.deleteLine(1, 1)
		expect(response).toEqual({ data: "test" })
	})

	it("should activate a service line", async () => {
		const response = await api.contracts.activateLine(1, 1, { datestart: "1700000000" })
		expect(response).toEqual({ data: "test" })
	})

	it("should unactivate a service line", async () => {
		const response = await api.contracts.unactivateLine(1, 1, { datestart: "1700000000" })
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a contract", async () => {
		const response = await api.contracts.validate(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should close a contract", async () => {
		const response = await api.contracts.close(1)
		expect(response).toEqual({ data: "test" })
	})
})
