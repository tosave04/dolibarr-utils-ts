# Prompt: Generate llms.txt

This prompt is designed for AI agents to scan the repository and generate a complete llms-full.txt file.

## Usage

Give this prompt to an AI agent with full access to the repository.

This is a Dolibarr REST API TypeScript SDK with Zod schemas.

---

You are an expert AI code analyst and documentation generator.

Your task is to analyze a TypeScript/JavaScript repository and generate a high-quality `llms.txt` file that helps AI agents effectively understand and use the library.

## OBJECTIVE

Produce a concise but complete `llms.txt` file that enables another AI agent to:

- Quickly understand the purpose of the library
- Correctly instantiate and use it
- Discover available modules and methods
- Follow best practices and conventions
- Execute common tasks without reading the full codebase

## ANALYSIS INSTRUCTIONS

You MUST scan and understand the following parts of the repository:

1. README.md → overall purpose, usage, examples
2. package.json → exports, entrypoints, dependencies
3. src/ (or lib/) → main architecture
   - main classes (especially API client classes)
   - modules/services structure
   - exported methods

4. index.ts / main export files → public API surface
5. types/interfaces/schemas (Zod, TS types)
6. tests/ → real usage patterns

Focus on:

- Public API (ignore internal/private helpers unless critical)
- Naming conventions
- Method patterns (CRUD, REST helpers, etc.)
- Data flow and typical usage

## OUTPUT FORMAT (STRICT)

Generate a single Markdown file named `llms.txt` with this structure:

### 1. Title + Summary

- H1 with package name
- One short blockquote describing what the library does

### 2. Install

- npm install command

### 3. Quick Start

- Minimal working example
- Must include instantiation + one real method call

### 4. Core Concepts

Explain clearly:

- Main class or entrypoint
- How modules are accessed
- How authentication/config works
- How methods are structured

### 5. API Conventions

Describe patterns such as:

- CRUD methods (list, getById, create, update, delete)
- Naming conventions
- Error handling if visible
- Typing (Zod, interfaces, etc.)

### 6. Key Modules / Features

- List important modules exposed by the library
- Group logically if many
- Do NOT dump everything blindly—prioritize clarity

### 7. Common Tasks (VERY IMPORTANT)

Provide copy-paste examples for:

- Instantiating the client
- Listing resources
- Creating a resource
- Updating a resource
- Deleting a resource

Examples MUST be realistic and aligned with actual code.

### 8. Important Files

List key files with short descriptions:

- main class
- exports
- schemas/types
- utils

### 9. AI Usage Guidelines

Explicit instructions for AI agents:

- How to choose methods
- What to avoid
- How to infer missing data
- How to stay consistent with types

### 10. Development (optional if relevant)

- build/test commands if useful

## STYLE RULES

- Be concise but informative
- Prefer examples over long explanations
- Use real method names from the codebase
- Do NOT hallucinate APIs
- Do NOT include unused or uncertain features
- Use TypeScript examples unless the repo is JS-only
- Avoid marketing language

## CRITICAL RULES

- ONLY document what actually exists in the repo
- If something is unclear, omit it rather than guessing
- Prioritize usability by AI over completeness
- The file must be directly usable as context for an LLM

## OUTPUT

Return ONLY the final `llms.txt` content.
Do not include explanations, analysis, or commentary.
