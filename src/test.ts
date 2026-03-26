import { readFileSync } from "fs"
import { join } from "path"
import { DolibarrApi, customerResearch, forgeSQLFilters, ProductSchema } from "./index.js"

// ─── Package.json ────────────────────────────────────────────────────────────
// Read package.json from the project root (process.cwd()) to access metadata.

const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8")) as {
	name: string
	version: string
}

// ─── Check runner ────────────────────────────────────────────────────────────
// Simple test runner: logs ✓/✗ per check, tracks pass/fail counts.
// To add a new check: call `check("description", booleanCondition)`.

let passed = 0
let failed = 0

const check = (label: string, ok: boolean, detail?: string) => {
	if (ok) {
		passed++
		console.log(`  ✓ ${label}`)
	} else {
		failed++
		console.error(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`)
	}
}

// ─── Post-build checks ──────────────────────────────────────────────────────
// Each numbered section is independent. Add, remove, or reorder freely.

const test = async () => {
	console.log(`\n  Post-build validation — ${pkg.name}@${pkg.version}\n`)

	// 1. Version — Ensure package.json version string is present
	check("package.json version is defined", typeof pkg.version === "string" && pkg.version.length > 0)

	// 2. Class instantiation — Verify DolibarrApi can be constructed
	const api = new DolibarrApi("http://localhost/test", "test_key")
	check("DolibarrApi instantiation works", api instanceof DolibarrApi)

	// 3. Module registration — Check every API module is accessible on the instance.
	//    To add a new module: append its property name to the array below.
	const expectedModules = [
		"accountancy", "agendaevents", "bankaccounts", "boms", "categories",
		"contacts", "contracts", "documents", "donations", "eventattendees",
		"expensereports", "interventions", "invoices", "knowledgemanagement",
		"login", "members", "mos", "multicurrencies", "objectlinks", "orders",
		"partnerships", "products", "projects", "proposals", "receptions",
		"recruitments", "salaries", "setup", "shipments", "status",
		"stockmovements", "subscriptions", "supplierinvoices", "supplierorders",
		"supplierproposals", "tasks", "thirdparties", "tickets", "users",
		"warehouses", "webhook", "workstations", "zapier",
	] as const
	const apiRecord = api as unknown as Record<string, unknown>
	const missingModules = expectedModules.filter((m) => typeof apiRecord[m] !== "object" || apiRecord[m] === null)
	check(`All ${expectedModules.length} API modules are registered`, missingModules.length === 0, missingModules.join(", "))

	// 4. Zod schema — Validate that Zod schemas parse correctly at runtime
	const parsed = ProductSchema.safeParse({ id: 1, label: "Test" })
	check("Zod schema parsing works (ProductSchema)", parsed.success === true)

	// 5. Utility function — Verify forgeSQLFilters produces a non-empty string
	const sql = forgeSQLFilters([{ field: "t.ref", operator: "like", value: "SO-%" }])
	check("forgeSQLFilters produces output", typeof sql === "string" && sql.length > 0)

	// 6. Runtime fetch — Ensure ping rejects gracefully on invalid URL
	try {
		await api.ping()
		check("ping rejects on invalid URL", false, "should have thrown")
	} catch {
		check("ping rejects on invalid URL", true)
	}

	// 7. Util async — Ensure customerResearch rejects without valid config
	try {
		await customerResearch({ search: "test" })
		check("customerResearch rejects without config", false, "should have thrown")
	} catch {
		check("customerResearch rejects without config", true)
	}

	// ─── Summary ─────────────────────────────────────────────────────────────
	// Exits with code 1 if any check failed (CI-compatible).
	const total = passed + failed
	console.log(`\n  ${passed}/${total} checks passed${failed > 0 ? ` (${failed} failed)` : ""}\n`)

	if (failed > 0) process.exit(1)
}

test()
