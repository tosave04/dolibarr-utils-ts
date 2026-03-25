import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Event Attendees", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list event attendees", async () => {
		const response = await api.eventattendees.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should list event attendees with parameters", async () => {
		const response = await api.eventattendees.list({ sortfield: "t.rowid", sortorder: "ASC", limit: 10 })
		expect(response).toEqual({ data: "test" })
	})

	it("should create an event attendee", async () => {
		const response = await api.eventattendees.create({ lastname: "Doe", email: "doe@test.com" })
		expect(response).toEqual({ data: "test" })
	})

	it("should get an event attendee by ID", async () => {
		const response = await api.eventattendees.getById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should get an event attendee by ref", async () => {
		const response = await api.eventattendees.getByRef("ATT-001")
		expect(response).toEqual({ data: "test" })
	})

	it("should update an event attendee by ID", async () => {
		const response = await api.eventattendees.updateById(1, { email: "new@test.com" })
		expect(response).toEqual({ data: "test" })
	})

	it("should update an event attendee by ref", async () => {
		const response = await api.eventattendees.updateByRef("ATT-001", { email: "new@test.com" })
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an event attendee by ID", async () => {
		const response = await api.eventattendees.deleteById(1)
		expect(response).toEqual({ data: "test" })
	})

	it("should delete an event attendee by ref", async () => {
		const response = await api.eventattendees.deleteByRef("ATT-001")
		expect(response).toEqual({ data: "test" })
	})
})
