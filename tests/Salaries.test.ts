import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Salaries", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list salaries", async () => {
		const response = await api.salaries.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list salaries with parameters", async () => {
		const response = await api.salaries.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10, page: 0 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create a salary", async () => {
		const response = await api.salaries.create({ label: "Salary Jan", amount: "3000" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a salary by ID", async () => {
		const response = await api.salaries.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a salary", async () => {
		const response = await api.salaries.update(1, { label: "Updated salary" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get all payments", async () => {
		const response = await api.salaries.getAllPayments()
		expect(response).toEqual({ data: "test" })
	})

	it("should get a payment by ID", async () => {
		const response = await api.salaries.getPayment(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a payment to a salary", async () => {
		const response = await api.salaries.addPayment(1, { datepaye: "2024-01-15", amount: "3000" })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a payment", async () => {
		const response = await api.salaries.updatePayment(1, { amount: "3500" })
		expect(response).toEqual({ data: "test" })
	})
})
