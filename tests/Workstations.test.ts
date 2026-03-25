import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Workstations", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list workstations", async () => {
		const response = await api.workstations.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list workstations with parameters", async () => {
		const response = await api.workstations.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a workstation by ID", async () => {
		const response = await api.workstations.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a workstation by ref", async () => {
		const response = await api.workstations.getByRef("WS-001")
		expect(response).toEqual({ data: "test" })
	})
})
