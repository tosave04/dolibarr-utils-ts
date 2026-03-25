import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Dolibarr Projects", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list projects", async () => {
		const response = await api.projects.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a project", async () => {
		const response = await api.projects.create({ ref: "PROJ01", title: "Test" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a project", async () => {
		const response = await api.projects.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a project by id", async () => {
		const response = await api.projects.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should update a project", async () => {
		const response = await api.projects.update(1, { title: "Updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get a project by ref", async () => {
		const response = await api.projects.getByRef("PROJ01")
		expect(response).toEqual({ data: "test" })
	})

	it("should get a project by ref_ext", async () => {
		const response = await api.projects.getByRefExt("EXT01")
		expect(response).toEqual({ data: "test" })
	})

	it("should get a project by email msgid", async () => {
		const response = await api.projects.getByMsgId("msg-id-123")
		expect(response).toEqual({ data: "test" })
	})

	it("should get tasks of a project", async () => {
		const response = await api.projects.getTasks(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get roles for a project", async () => {
		const response = await api.projects.getRoles(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should validate a project", async () => {
		const response = await api.projects.validate(1)
		expect(response).toEqual({ data: "test" })
	})
})
