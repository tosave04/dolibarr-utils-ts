import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Accountancy", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should export data", async () => {
		const response = await api.accountancy.exportData()
		expect(response).toEqual({ data: "test" })
	})

	it("should export data with parameters", async () => {
		const response = await api.accountancy.exportData({
			period: 1,
			date_min: "20240101",
			date_max: "20240131",
			format: "csv",
		})
		expect(response).toEqual({ data: "test" })
	})
})
