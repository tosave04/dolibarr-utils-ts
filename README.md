# @tosave04/dolibarr-utils-ts

Typescript communication tools, Zod schemas, and utilities for the Dolibarr REST API.

## Description

`@tosave04/dolibarr-utils-ts` is a TypeScript library designed to facilitate communication with the Dolibarr REST API. It includes a collection of methods, interfaces, and schemas that simplify the process of interacting with Dolibarr, a popular open-source ERP and CRM system. The library provides a structured way to perform CRUD operations and other common actions on various Dolibarr modules.

## Features

- **Full API coverage** — 44 modules covering 100% of the Dolibarr REST API endpoints
- **Strictly typed Zod 4 schemas** — Validated interfaces for all Dolibarr objects with precise types
- **Dual format** — CJS + ESM + `.d.ts` output via tsup
- **TypeScript strict** — No `as any` in source code
- **JSDoc documented** — All public methods documented with `@param` and `@return`
- **534 tests** across 46 test suites

## Dolibarr

The library targets Dolibarr version **v22.0.4** REST API. It is backward compatible with v17.0.2+.

## Installation

To install the package, use npm:

```bash
npm install @tosave04/dolibarr-utils-ts
```

or

```bash
yarn add @tosave04/dolibarr-utils-ts
```

## Usage

Here's a quick guide on how to use the `@tosave04/dolibarr-utils-ts` module in your project.

### Importing and Instantiating the API

First, you need to import and instantiate the `DolibarrApi` class. You'll need to provide your Dolibarr API URL and API key.

```typescript
import { DolibarrApi } from "@tosave04/dolibarr-utils-ts"

const url = String(process.env.DOLIBARR_API_URL)
const key = String(process.env.DOLIBARR_API_KEY)

const dolibarrApi = new DolibarrApi(url, key)
```

### Example Usage

#### Ping the API

Check the API status using the `ping` method:

```typescript
dolibarrApi
	.ping()
	.then((response) => {
		console.log("API Status:", response)
	})
	.catch((error) => {
		console.error("Error:", error)
	})
```

#### List Proposals

Retrieve a list of proposals with optional sorting:

```typescript
dolibarrApi.proposals
	.list({ sortfield: "t.rowid", sortorder: "ASC" })
	.then((proposals) => {
		console.log("Proposals:", proposals)
	})
	.catch((error) => {
		console.error("Error:", error)
	})
```

#### Create a New Product

Create a new product in Dolibarr:

```typescript
const newProduct = {
	label: "New Product",
	price: 100,
	// Other product fields...
}

dolibarrApi.products
	.create(newProduct)
	.then((productId) => {
		console.log("Created Product ID:", productId)
	})
	.catch((error) => {
		console.error("Error:", error)
	})
```

#### Update an Existing Product

Update an existing product by its ID:

```typescript
const updatedProduct = {
	label: "Updated Product",
	price: 150,
	// Other product fields...
}

dolibarrApi.products
	.update(1, updatedProduct)
	.then((response) => {
		console.log("Update Response:", response)
	})
	.catch((error) => {
		console.error("Error:", error)
	})
```

#### Delete a Product

Delete a product by its ID:

```typescript
dolibarrApi.products
	.delete(1)
	.then((response) => {
		console.log("Delete Response:", response)
	})
	.catch((error) => {
		console.error("Error:", error)
	})
```

## Modules

The `DolibarrApi` class provides methods for all 44 Dolibarr REST API modules:

| Module | Endpoint | Module | Endpoint |
|---|---|---|---|
| `accountancy` | `/accountancy` | `multicurrencies` | `/multicurrencies` |
| `agendaevents` | `/agendaevents` | `objectlinks` | `/objectlinks` |
| `bankaccounts` | `/bankaccounts` | `orders` | `/orders` |
| `boms` | `/boms` | `partnerships` | `/partnerships` |
| `categories` | `/categories` | `products` | `/products` |
| `contacts` | `/contacts` | `projects` | `/projects` |
| `contracts` | `/contracts` | `proposals` | `/proposals` |
| `documents` | `/documents` | `receptions` | `/receptions` |
| `donations` | `/donations` | `recruitments` | `/recruitments` |
| `eventattendees` | `/agendaevents` | `salaries` | `/salaries` |
| `expensereports` | `/expensereports` | `setup` | `/setup` |
| `interventions` | `/interventions` | `shipments` | `/shipments` |
| `invoices` | `/invoices` | `status` | `/status` |
| `knowledgemanagement` | `/knowledgemanagement` | `stockmovements` | `/stockmovements` |
| `login` | `/login` | `subscriptions` | `/subscriptions` |
| `members` | `/members` | `supplierinvoices` | `/supplierinvoices` |
| `mos` | `/mos` | `supplierorders` | `/supplierorders` |
| `tasks` | `/tasks` | `supplierproposals` | `/supplier_proposals` |
| `thirdparties` | `/thirdparties` | `tickets` | `/tickets` |
| `users` | `/users` | `warehouses` | `/warehouses` |
| `webhook` | `/webhook` | `workstations` | `/workstations` |
| `zapier` | `/zapier` | | |

Each module includes methods for listing, creating, updating, and deleting resources, plus module-specific operations.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue on GitHub.

### Adding a new module

1. Clone `src/methods/_template.ts` for methods
2. Clone `src/interfaces/_template.interfaces.ts` for the Zod schema + interface, export in `src/interfaces/index.ts`
3. Register the module in `src/DolibarrApi.class.ts`
4. Clone `tests/_template.ts` (rename to `.test.ts`) for tests
5. Validate:

```bash
yarn test        # Jest — all tests must pass
yarn build       # tsup — CJS + ESM + DTS
yarn test-dist   # Runtime check
```

## License

This project is licensed under the GPL-3.0 License.
