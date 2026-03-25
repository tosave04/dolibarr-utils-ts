import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Subscriptions", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list subscriptions", async () => {
		const response = await api.subscriptions.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list subscriptions with parameters", async () => {
		const response = await api.subscriptions.list({ sortfield: "dateadh", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a subscription", async () => {
		const response = await api.subscriptions.create({ fk_adherent: "1", dateh: "2024-01-01", datef: "2024-12-31", amount: "100" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a subscription", async () => {
		const response = await api.subscriptions.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a subscription by id", async () => {
		const response = await api.subscriptions.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a subscription", async () => {
		const response = await api.subscriptions.update(1, { amount: "200" })
		expect(response).toEqual({ data: "test" })
	})
})
