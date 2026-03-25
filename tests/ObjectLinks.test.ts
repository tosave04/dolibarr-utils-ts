import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Object Links", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should get an object link by ID", async () => {
		const response = await api.objectlinks.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get object links by values", async () => {
		const response = await api.objectlinks.getByValues({ fk_source: 1, sourcetype: "propal", fk_target: 2, targettype: "commande" })
		expect(response).toEqual({ data: "test" })
	})

	it("should create an object link", async () => {
		const response = await api.objectlinks.create({ fk_source: 1, sourcetype: "propal", fk_target: 2, targettype: "commande" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an object link by ID", async () => {
		const response = await api.objectlinks.deleteById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an object link by values", async () => {
		const response = await api.objectlinks.deleteByValues({ fk_source: 1, sourcetype: "propal", fk_target: 2, targettype: "commande" })
		expect(response).toEqual({ data: "test" })
	})
})
