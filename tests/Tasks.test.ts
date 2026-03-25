import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Dolibarr Tasks", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list tasks", async () => {
		const response = await api.tasks.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create a task", async () => {
		const response = await api.tasks.create({ ref: "TASK01", label: "Test", fk_project: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete a task", async () => {
		const response = await api.tasks.delete(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a task by id", async () => {
		const response = await api.tasks.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get a task by id with timespent", async () => {
		const response = await api.tasks.getById(1, { includetimespent: 1 })
		expect(response).toEqual({ data: "test" })
	})

	it("should update a task", async () => {
		const response = await api.tasks.update(1, { label: "Updated" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get roles for a task", async () => {
		const response = await api.tasks.getRoles(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get time spent of a task", async () => {
		const response = await api.tasks.getTimeSpent(1, 10)
		expect(response).toEqual({ data: "test" })
	})

	it("should add time spent to a task", async () => {
		const response = await api.tasks.addTimeSpent(1, { date: "2025-01-01 08:00:00", duration: 3600 })
		expect(response).toEqual({ data: "test" })
	})

	it("should update time spent for a task", async () => {
		const response = await api.tasks.updateTimeSpent(1, 10, { date: "2025-01-01 08:00:00", duration: 7200 })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete time spent for a task", async () => {
		const response = await api.tasks.deleteTimeSpent(1, 10)
		expect(response).toEqual({ data: "test" })
	})
})
