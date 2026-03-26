import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Members", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list members", async () => {
		const response = await api.members.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a member", async () => {
		const response = await api.members.create({ login: "test" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a member", async () => {
		const response = await api.members.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member by id", async () => {
		const response = await api.members.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a member", async () => {
		const response = await api.members.update(1, { login: "updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member by thirdparty", async () => {
		const response = await api.members.getByThirdparty(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member by thirdparty email", async () => {
		const response = await api.members.getByThirdpartyEmail("test@example.com")
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member by thirdparty barcode", async () => {
		const response = await api.members.getByThirdpartyBarcode("123456")
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member by thirdparty accounts", async () => {
		const response = await api.members.getByThirdpartyAccounts("website", "ACC123")
		expect(response).toEqual({ data: "test" })
	})

	it("should get subscriptions", async () => {
		const response = await api.members.getSubscriptions(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should create a subscription", async () => {
		const response = await api.members.createSubscription(1, {
			start_date: "1704067200",
			end_date: "1735689600",
			amount: 50,
			label: "Annual",
		})
		expect(response).toEqual({ data: "test" })
	})

	it("should get categories", async () => {
		const response = await api.members.getCategories(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should list member types", async () => {
		const response = await api.members.listTypes()
		expect(response).toEqual({ data: "test" })
	})

	it("should get a member type", async () => {
		const response = await api.members.getType(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should create a member type", async () => {
		const response = await api.members.createType({ label: "Premium" })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a member type", async () => {
		const response = await api.members.updateType(1, { label: "Updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a member type", async () => {
		const response = await api.members.deleteType(1)
		expect(response).toEqual({ data: "test" })
	})
})
