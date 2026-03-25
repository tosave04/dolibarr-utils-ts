import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Supplier Invoices", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list supplier invoices", async () => {
		const response = await api.supplierinvoices.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a supplier invoice", async () => {
		const response = await api.supplierinvoices.create({ socid: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a supplier invoice", async () => {
		const response = await api.supplierinvoices.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a supplier invoice by id", async () => {
		const response = await api.supplierinvoices.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a supplier invoice", async () => {
		const response = await api.supplierinvoices.update(1, { ref_supplier: "INV-001" })
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a supplier invoice", async () => {
		const response = await api.supplierinvoices.validate(1, { idwarehouse: 0, notrigger: 0 })
		expect(response).toEqual({ data: "test" })
	})

	it("should set a supplier invoice to draft", async () => {
		const response = await api.supplierinvoices.setToDraft(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get payments of a supplier invoice", async () => {
		const response = await api.supplierinvoices.getPayments(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a payment to a supplier invoice", async () => {
		const response = await api.supplierinvoices.addPayment(1, {
			datepaye: 1704067200,
			payment_mode_id: 1,
			closepaidinvoices: "yes",
			accountid: 1,
		})
		expect(response).toEqual({ data: "test" })
	})

	it("should get lines of a supplier invoice", async () => {
		const response = await api.supplierinvoices.getLines(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should add a line to a supplier invoice", async () => {
		const response = await api.supplierinvoices.addLine(1, { qty: 1, subprice: 100 })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a line of a supplier invoice", async () => {
		const response = await api.supplierinvoices.updateLine(1, 1, { qty: 2 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a line of a supplier invoice", async () => {
		const response = await api.supplierinvoices.deleteLine(1, 1)
		expect(response).toEqual({ data: "test" })
	})
})
