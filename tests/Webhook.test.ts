import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Webhook", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list webhook targets", async () => {
		const response = await api.webhook.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list webhook targets with parameters", async () => {
		const response = await api.webhook.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a webhook target by ID", async () => {
		const response = await api.webhook.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should create a webhook target", async () => {
		const response = await api.webhook.create({ url: "https://example.com/hook", trigger_codes: "ORDER_VALIDATE" })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a webhook target", async () => {
		const response = await api.webhook.update(1, { url: "https://example.com/hook2" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a webhook target", async () => {
		const response = await api.webhook.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should list available triggers", async () => {
		const response = await api.webhook.listTriggers()
		expect(response).toEqual({ data: "test" })
	})
})
