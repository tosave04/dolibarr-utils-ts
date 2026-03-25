import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Supplier Orders", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list supplier orders", async () => {
		const response = await api.supplierorders.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a supplier order", async () => {
		const response = await api.supplierorders.create({ socid: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a supplier order", async () => {
		const response = await api.supplierorders.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a supplier order by id", async () => {
		const response = await api.supplierorders.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a supplier order", async () => {
		const response = await api.supplierorders.update(1, { ref_supplier: "REF-001" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get contacts of a supplier order", async () => {
		const response = await api.supplierorders.getContacts(1, { source: "external" })
		expect(response).toEqual({ data: "test" })
	})

	it("should add a contact to a supplier order", async () => {
		const response = await api.supplierorders.addContact(1, 2, "BILLING", "external")
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a contact from a supplier order", async () => {
		const response = await api.supplierorders.deleteContact(1, 2, "BILLING", "external")
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a supplier order", async () => {
		const response = await api.supplierorders.validate(1, { idwarehouse: 0, notrigger: 0 })
		expect(response).toEqual({ data: "test" })
	})

	it("should approve a supplier order", async () => {
		const response = await api.supplierorders.approve(1, { idwarehouse: 0, secondlevel: 0 })
		expect(response).toEqual({ data: "test" })
	})

	it("should make an order (send to vendor)", async () => {
		const response = await api.supplierorders.makeOrder(1, { date: 1704067200, method: 1, comment: "Sent" })
		expect(response).toEqual({ data: "test" })
	})

	it("should receive an order", async () => {
		const response = await api.supplierorders.receiveOrder(1, {
			closeopenorder: 1,
			comment: "Received",
			lines: [{ id: 14, fk_product: 112, qty: 18, warehouse: 1 }],
		})
		expect(response).toEqual({ data: "test" })
	})
})
