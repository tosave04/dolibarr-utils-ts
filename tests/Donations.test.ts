import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Donations", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list donations", async () => {
		const response = await api.donations.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list donations with parameters", async () => {
		const response = await api.donations.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a donation", async () => {
		const response = await api.donations.create({ amount: "100" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a donation", async () => {
		const response = await api.donations.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a donation by id", async () => {
		const response = await api.donations.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a donation", async () => {
		const response = await api.donations.update(1, { amount: "200" })
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a donation", async () => {
		const response = await api.donations.validate(1)
		expect(response).toEqual({ data: "test" })
	})
})
