import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Interventions", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list interventions", async () => {
		const response = await api.interventions.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list interventions with parameters", async () => {
		const response = await api.interventions.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create an intervention", async () => {
		const response = await api.interventions.create({ socid: "1", description: "Test" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an intervention", async () => {
		const response = await api.interventions.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get an intervention by id", async () => {
		const response = await api.interventions.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get an intervention by ref", async () => {
		const response = await api.interventions.getByRef("FI2401-0001")
		expect(response).toEqual({ data: "test" })
	})

	it("should get an intervention by ref_ext", async () => {
		const response = await api.interventions.getByRefExt("EXT-001")
		expect(response).toEqual({ data: "test" })
	})

	it("should update an intervention", async () => {
		const response = await api.interventions.update(1, { description: "Updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should add a line to an intervention", async () => {
		const response = await api.interventions.addLine(1, {
			description: "Intervention line",
			date: "2024-01-01",
			duration: 3600,
		})
		expect(response).toEqual({ data: "test" })
	})

	it("should validate an intervention", async () => {
		const response = await api.interventions.validate(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should close an intervention", async () => {
		const response = await api.interventions.close(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should reopen an intervention", async () => {
		const response = await api.interventions.reopen(1)
		expect(response).toEqual({ data: "test" })
	})
})
