import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Expense Reports", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list expense reports", async () => {
		const response = await api.expensereports.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list expense reports with parameters", async () => {
		const response = await api.expensereports.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create an expense report", async () => {
		const response = await api.expensereports.create({ fk_user_author: "1" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an expense report", async () => {
		const response = await api.expensereports.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get an expense report by id", async () => {
		const response = await api.expensereports.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update an expense report", async () => {
		const response = await api.expensereports.update(1, { note_public: "updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should validate an expense report", async () => {
		const response = await api.expensereports.validate(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should approve an expense report", async () => {
		const response = await api.expensereports.approve(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should deny an expense report", async () => {
		const response = await api.expensereports.deny(1, { details: "Incomplete documentation" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get all expense report payments", async () => {
		const response = await api.expensereports.getAllPayments()
		expect(response).toEqual({ data: "test" })
	})

	it("should get a payment by id", async () => {
		const response = await api.expensereports.getPaymentById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a payment to an expense report", async () => {
		const response = await api.expensereports.addPayment(1, {
			datepaid: "2024-01-01",
			fk_typepayment: 1,
			amounts: { "1": 100 },
		})
		expect(response).toEqual({ data: "test" })
	})

	it("should update a payment of an expense report", async () => {
		const response = await api.expensereports.updatePayment(1, { amount: "200" })
		expect(response).toEqual({ data: "test" })
	})
})
