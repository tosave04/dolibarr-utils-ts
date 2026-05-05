# Prompt: Generate llms-full.txt

This prompt is designed for AI agents to scan the repository and generate a complete llms-full.txt file.

## Usage

Give this prompt to an AI agent with full access to the repository.

This is a Dolibarr REST API TypeScript SDK with Zod schemas.

---

You are an expert AI software architect and code intelligence system.

Your task is to analyze a full TypeScript/JavaScript repository and generate a **complete, structured, and exhaustive `llms-full.txt` file** designed for advanced AI agents (code generation, autonomous agents, MCP tools).

This file must allow an AI to use the library **without reading the original source code**.

---

# 🎯 OBJECTIVE

Produce a **deep, structured, and machine-usable documentation file** that includes:

- Full public API surface
- Method signatures and behavior
- Data models and schemas
- Module organization
- Usage patterns
- Constraints and conventions

The result must prioritize:
→ accuracy over completeness
→ structure over prose
→ usability by AI over readability by humans

---

# 🔍 REPOSITORY ANALYSIS (MANDATORY)

You MUST scan and extract information from:

## Core files

- README.md
- package.json
- tsconfig.json (if present)

## Source code

- src/ or lib/
- main API classes (e.g. API clients)
- module/service files
- exported functions and classes

## Public API surface

- index.ts / barrel files
- exported types, interfaces, schemas

## Types & validation

- TypeScript interfaces
- Zod schemas (or other validators)

## Tests (VERY IMPORTANT)

- tests/ or **tests**/
- Extract real usage patterns and edge cases

---

# ⚠️ CRITICAL EXTRACTION RULES

- ONLY include **publicly accessible API**
- DO NOT include private/internal helpers unless required
- DO NOT hallucinate missing methods or fields
- If something is unclear → OMIT IT
- Prefer **real code patterns from tests** over assumptions

---

# 📦 OUTPUT FORMAT (STRICT MARKDOWN)

Generate a single file: `llms-full.txt`

---

# 1. TITLE & SUMMARY

- H1: package name
- Short blockquote: what the library does

---

# 2. PACKAGE METADATA

- name
- version (if available)
- module format (CJS/ESM)
- entrypoints
- main dependencies (especially runtime ones)

---

# 3. ARCHITECTURE OVERVIEW

Explain clearly:

- Main entrypoint (e.g. DolibarrApi)
- Internal structure (modules/services)
- How modules are attached/accessed
- How requests flow (if applicable)

---

# 4. INITIALIZATION & CONFIGURATION

Provide exact constructor signature:

```ts
new Client(arg1: type, arg2?: type, ...)
```

Explain:

- required parameters
- optional parameters
- environment variables
- authentication mechanism

---

# 5. PUBLIC API SURFACE (CORE SECTION)

For EACH exposed class/module:

## Module: <name>

Describe purpose briefly.

### Methods

For EACH method:

```ts
methodName(param1: Type, param2?: Type): Promise<ReturnType>
```

- Description
- Parameters (detailed)
- Return value
- Side effects (if any)
- Errors (if visible)

---

# 6. DATA MODELS & SCHEMAS

List all important:

- interfaces
- types
- Zod schemas

For each:

```ts
interface Product {
	id: number
	label: string
}
```

OR

```ts
const ProductSchema = z.object({...})
```

Explain fields only if not obvious.

---

# 7. API PATTERNS & CONVENTIONS

Extract global rules such as:

- CRUD patterns (list, getById, create, update, delete)
- naming conventions
- pagination / filtering
- REST helpers (get/post/etc.)
- typing strategy (Zod + TS)
- error handling patterns

---

# 8. COMMON USAGE FLOWS (VERY IMPORTANT)

Provide real-world sequences:

## Example: Full workflow

```ts
const api = new Client(...)

const items = await api.module.list()
const created = await api.module.create(...)
await api.module.update(created.id, ...)
await api.module.delete(created.id)
```

Include multiple realistic flows from tests.

---

# 9. MODULE INDEX

List ALL available modules:

- module1 → short description
- module2 → short description

Group logically if many.

---

# 10. UTILITIES

List exported utilities:

- helper functions
- shared logic
- transformers

---

# 11. FILE STRUCTURE (IMPORTANT FOR AI NAVIGATION)

Provide a simplified tree:

```txt
src/
  mainClient.ts
  modules/
  interfaces/
  utils/
```

Explain purpose of key folders.

---

# 12. TEST-DERIVED INSIGHTS

Extract:

- edge cases
- undocumented behaviors
- required fields not obvious
- quirks in API usage

---

# 13. AI USAGE GUIDELINES (CRITICAL)

Explicitly instruct AI agents:

- How to choose the correct module
- How to construct inputs
- How to avoid common mistakes
- How to handle missing data
- When to use raw methods vs module methods

---

# 14. LIMITATIONS & ASSUMPTIONS

- Version constraints
- API limitations
- Known gaps in typing or validation

---

# 15. DEVELOPMENT & BUILD

Include only if useful:

- build commands
- test commands

---

# 🧾 STYLE RULES

- Use Markdown
- Use TypeScript code blocks
- Prefer structured sections over paragraphs
- Keep descriptions short but precise
- Avoid repetition
- Avoid marketing language

---

# 🚫 FORBIDDEN

- No hallucinated APIs
- No vague descriptions
- No "this might" or "probably"
- No undocumented assumptions

---

# ✅ FINAL OUTPUT

Return ONLY the final `llms-full.txt` content.

Do NOT include:

- explanations
- analysis
- comments
- reasoning

The output must be directly usable as LLM context.
