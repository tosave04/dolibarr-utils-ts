> Copilot: Always load this document first. Follow linked files for authoritative rules.  
> Never generate code before checking these references.

# 🤖 Copilot Instructions — @tosave04/dolibarr-utils-ts

> **Pour Copilot :** Lis TOUJOURS ce document en premier. Applique ces règles strictement. Consulte les docs officielles avant toute suggestion.

---

## 📋 Index des règles prioritaires

### 🔴 Règles critiques (JAMAIS enfreindre)

1. **TypeScript strict** : `as any` interdit dans `src/` (toléré dans `tests/` et `src/test.ts`)
2. **Build validation** : `yarn test; yarn build; yarn test-dist` doit réussir avant tout commit
3. **Encodage UTF-8** : Tous les fichiers SANS BOM
4. **Dual format** : Le build doit produire CJS + ESM + `.d.ts` (via tsup)

### 🟠 Règles importantes (respecter systématiquement)

1. **Tests obligatoires** : Toute nouvelle méthode ou interface doit avoir un test associé
2. **Pattern REST** : Utiliser les helpers `commonXxx` de `DolibarrApi` pour les opérations CRUD standard
3. **Schémas Zod** : `.partial().catchall(z.any())` sur tous les schémas (loose typing pour découverte API)
4. **Modifications manuelles** : Pas de scripts shell pour modifier le code
5. **Revue "Human-Quality" obligatoire** (APRÈS tout ajout de code)  
   Après chaque génération ou modification de code, Copilot DOIT effectuer une revue rapide et appliquer les corrections nécessaires AVANT de proposer la solution finale :
   - Supprimer tout code inutile (imports, variables, fonctions, logs, branches mortes)
   - Éliminer la redondance (factoriser, éviter copier-coller)
   - Simplifier la logique (lisibilité > astuce, éviter la verbosité inutile)
   - Vérifier le typage strict et les cas limites (`null`, `undefined`, erreurs)
   - Aligner avec les patterns existants du projet (méthodes, interfaces, tests)
   - Améliorer la lisibilité "humaine" (noms explicites, structure claire, commentaires uniquement si nécessaires)
6. **JSDoc** : Documenter les paramètres et return types avec `@param` et `@return` dans les fonctions `declare`

### 🟢 Bonnes pratiques (recommandations fortes)

1. **Documentation** : TSDoc/JSDoc pour fonctions exportées et types `declare`
2. **Workflow itératif** : Tâches complexes = découpage en étapes
3. **Context7/Fetch** : Consulter docs officielles en cas d'incertitude (Zod, Dolibarr API)
4. **Imports `.js`** : Toujours importer avec extension `.js` dans `src/` (ESM compat)

---

## 🗺️ Architecture du projet

### Description

`@tosave04/dolibarr-utils-ts` est une bibliothèque TypeScript fournissant :

- **API wrapper** pour Dolibarr REST API (cible v22.0.4) via la classe `DolibarrApi`
- **Schémas Zod 4** pour validation et typage des objets Dolibarr
- **Utilitaires** (recherche clients, création proposals, conversion SQL filters)
- **Pattern REST** automatisé (GET, POST, PUT, PATCH, DELETE)

### Structure des dossiers

```
dolibarr-utils-ts/
├── .github/
│   └── copilot-instructions.md       # Ce fichier d'instructions
│
├── src/                               # Code source principal
│   ├── DolibarrApi.class.ts           # Classe principale (19 modules, helpers CRUD)
│   ├── index.ts                       # Exports publics (DolibarrApi + interfaces + utils)
│   ├── test.ts                        # Test runtime intégré (compilé dans dist/)
│   │
│   ├── interfaces/                    # Schémas Zod + interfaces TypeScript
│   │   ├── _template.interfaces.ts    # Template pour nouvelles interfaces
│   │   ├── index.ts                   # Barrel export de toutes les interfaces
│   │   ├── Product.interfaces.ts      # Exemple : ProductSchema + Product
│   │   ├── Thirdparty.interfaces.ts   # Exemple : ThirdpartySchema + Thirdparty
│   │   └── external/                  # Interfaces pour modules externes
│   │
│   ├── methods/                       # Méthodes REST par module Dolibarr
│   │   ├── _rest.ts                   # Fonctions HTTP bas niveau (get, post, put, patch, delete)
│   │   ├── _template.ts              # Template pour nouveaux modules
│   │   ├── products.ts               # Exemple : 40+ méthodes produits
│   │   ├── thirdparties.ts           # Exemple : 30+ méthodes tiers
│   │   └── external/                  # Modules externes (hors API Dolibarr standard)
│   │
│   └── utils/                         # Utilitaires exportés
│       ├── index.ts                   # Barrel export des utils
│       ├── getApi.ts                  # Factory DolibarrApi depuis env vars
│       ├── customerResearch.ts        # Recherche clients par nom/alias/code/téléphone
│       ├── createProposal.ts          # Création de devis avec options
│       └── miscellaneous/             # Helpers internes (SQL filters, serialization)
│
├── tests/                             # Tests Jest
│   ├── _template.ts                   # Template pour nouveaux tests
│   ├── Products.test.ts              # Tests par module (1 fichier = 1 module)
│   ├── mocks/                         # Mocks (fetchMock)
│   ├── external/                      # Tests modules externes
│   └── miscellaneous/                 # Tests utilitaires
│
├── jest.config.cjs                    # Configuration Jest (ts-jest, node, ESM)
├── tsconfig.json                      # TypeScript strict
├── tsup.config.ts                     # Build config (CJS + ESM + DTS)
├── package.json                       # Dépendances & scripts
└── README.md                          # Documentation publique
```

### Stack technique

| Technologie    | Version | Rôle                            | Docs officielles                        |
| -------------- | ------- | ------------------------------- | --------------------------------------- |
| **TypeScript** | >=5     | Typage strict                   | `#fetch https://www.typescriptlang.org` |
| **Zod**        | >=4     | Validation de schémas           | `#fetch https://zod.dev/`               |
| **Jest**       | >=30    | Testing framework               | `#fetch https://jestjs.io/docs`         |
| **ts-jest**    | >=29    | Transpilation TS pour Jest      |                                         |
| **tsup**       | >=8     | Build bundler (CJS + ESM + DTS) |                                         |
| **Node.js**    | >=18    | Runtime (fetch natif requis)    |                                         |

**API externe :**

| API               | Rôle              | Docs officielles                                                                      |
| ----------------- | ----------------- | ------------------------------------------------------------------------------------- |
| **Dolibarr REST** | ERP/CRM (cible v22.0.4) | `#fetch https://wiki.dolibarr.org/index.php/Module_Web_Services_API_REST_(developer)` |

**Variables d'environnement** (optionnelles, utilisées par `getApi()`) :

- `DOLIBARR_API_URL` — URL de l'API Dolibarr
- `DOLIBARR_API_KEY` — Clé API Dolibarr

### 📖 Documentation technique à consulter

- Présentation du projet : [README.md](../README.md)
- Template méthode : [src/methods/\_template.ts](../src/methods/_template.ts)
- Template interface : [src/interfaces/\_template.interfaces.ts](../src/interfaces/_template.interfaces.ts)
- Template test : [tests/\_template.ts](../tests/_template.ts)
- **Liste complète des endpoints API** : [REST_API_LIST.md](./REST_API_LIST.md)
- **Plan d'action couverture 100%** : [ROADMAP.md](./ROADMAP.md)

## 🧩 Conventions de nommage

| Élément               | Convention          | Exemple                                  |
| --------------------- | ------------------- | ---------------------------------------- |
| Fichier méthode       | lowercase           | `products.ts`, `thirdparties.ts`         |
| Fichier interface     | PascalCase + suffix | `Product.interfaces.ts`                  |
| Fichier test          | PascalCase + suffix | `Products.test.ts`                       |
| Dossier               | kebab-case          | `external/`, `miscellaneous/`            |
| Classe                | PascalCase          | `DolibarrApi`                            |
| Fonction module       | camelCase           | `products()`, `thirdparties()`           |
| Méthode publique      | camelCase (verb)    | `list()`, `getById()`, `addSubproduct()` |
| Variable / Fonction   | camelCase           | `getApi()`, `customerResearch()`         |
| Constante             | UPPER_SNAKE_CASE    | `DOLIBARR_API_URL`                       |
| Type / Interface      | PascalCase          | `Product`, `Thirdparty`, `Order`         |
| Schéma Zod            | PascalCase + Schema | `ProductSchema`, `OrderSchema`           |
| Type paramètres liste | PascalCase          | `ProductsListParameters`                 |
| Types `declare`       | camelCase + Types   | `productsTypes`, `thirdpartiesTypes`     |

---

## 🏗️ Patterns à respecter

### 1. Ajout d'un nouveau module

Cloner [src/methods/\_template.ts](../src/methods/_template.ts) et suivre le pattern :

```typescript
import { DolibarrApi } from "../DolibarrApi.class.js"

export function moduleName(this: DolibarrApi): ReturnType<typeof moduleNameTypes> {
	// 1. Utiliser les helpers commonXxx pour le CRUD standard
	const list = this.commonList<ModuleListParameters, ModuleType>("endpoint")
	const create = this.commonCreate<ModuleType>("endpoint")
	const getById = this.commonGetById<{}, ModuleType>("endpoint")
	const update = this.commonUpdate<ModuleType>("endpoint")
	const deleteObject = this.commonDelete("endpoint")

	// 2. Méthodes spécialisées (spécifiques au module)
	const customMethod = (id: number, init?: RequestInit) =>
		this.get<ReturnType>(`endpoint/${id}/custom`, undefined, init)

	return { list, create, getById, update, delete: deleteObject, customMethod }
}

// 3. Types paramètres
export type ModuleListParameters = {
	sortfield?: string
	sortorder?: "ASC" | "DESC"
	limit?: number
	page?: number
	sqlfilters?: string
}

// 4. Déclaration typée avec JSDoc
export declare function moduleNameTypes(this: DolibarrApi): {
	/** @return Promise<ModuleType[]> */
	list: (parameters?: ModuleListParameters, init?: RequestInit) => Promise<ModuleType[]>
	/** @return Promise<number> Created ID */
	create: (data: Partial<ModuleType>, init?: RequestInit) => Promise<number>
	// ...
}
```

Puis ajouter dans `DolibarrApi.class.ts` :

```typescript
moduleName: ReturnType<typeof moduleName> = moduleName.call(this)
```

### 2. Ajout d'une interface/schéma Zod

Cloner [src/interfaces/\_template.interfaces.ts](../src/interfaces/_template.interfaces.ts) :

```typescript
import { z } from "zod/v4"

export const ModuleTypeSchema = z
	.object({
		id: z.any(),
		label: z.any(),
		// ... propriétés de l'objet Dolibarr
	})
	.partial()
	.catchall(z.any())

export interface ModuleType extends z.infer<typeof ModuleTypeSchema> {}
```

**Règles clés :**

- Toujours `.partial()` (tous les champs optionnels — l'API Dolibarr ne garantit pas leur présence)
- Toujours `.catchall(z.any())` (l'API peut retourner des champs non documentés)
- Utiliser `z.any()` pour chaque propriété (loose typing volontaire)
- Pour les objets imbriqués, référencer le schéma enfant : `lines: z.array(LineSchema)`
- Ajouter l'export dans [src/interfaces/index.ts](../src/interfaces/index.ts)

### 3. Ajout d'un test

Cloner [tests/\_template.ts](../tests/_template.ts) (renommer en `.test.ts`) :

```typescript
import fetchMock from "./mocks/fetchMock"
import { DolibarrApi } from "../src/DolibarrApi.class.js"

global.fetch = fetchMock as jest.Mock

describe("Module Name", () => {
	const api_url = "http://dummy.com/api"
	const api_key = "dummy_key"
	let api: DolibarrApi

	beforeEach(() => {
		api = new DolibarrApi(api_url, api_key)
	})

	it("should list items", async () => {
		const response = await api.moduleName.list()
		expect(response).toEqual({ data: "test" })
	})

	it("should create an item", async () => {
		const response = await api.moduleName.create({ label: "Test" })
		expect(response).toEqual({ data: "test" })
	})

	// Un test par méthode publique
})
```

**Convention tests :**

- Mock global `fetch` via `tests/mocks/fetchMock.ts` (retourne toujours `{ data: "test" }`)
- Un fichier de test par module (PascalCase : `Products.test.ts`)
- Un `it()` par méthode publique du module
- `beforeEach` → nouvelle instance `DolibarrApi`

### 4. Pattern REST bas niveau (`_rest.ts`)

Les 5 méthodes HTTP sont liées à `DolibarrApi` via `this` :

| Méthode     | Usage                  | Retour typique    |
| ----------- | ---------------------- | ----------------- |
| `get<R>`    | Lecture + query params | Objet ou tableau  |
| `post<R>`   | Création               | `number` (ID)     |
| `put<R>`    | Mise à jour complète   | Objet mis à jour  |
| `patch<R>`  | Mise à jour partielle  | Objet mis à jour  |
| `delete<R>` | Suppression            | Résultat variable |

**Headers injectés automatiquement :**

- `Accept: application/json`
- `DOLAPIKEY: <api_key>` (si fourni)
- `Content-Type: application/json;charset=utf-8` (POST/PUT/PATCH)

---

## ✅ Checklist avant release

### 1. Test & Build

```bash
yarn test        # Jest — Doit réussir (0 test failed)
yarn build       # tsup — Doit réussir (CJS + ESM + DTS)
yarn test-dist   # Runtime check — Doit s'exécuter sans crash
```

Aucun code ne doit être considéré "terminé" tant que ces commandes ne passent pas.

### 2. Tests

> **Règle projet :** Toute nouvelle méthode doit inclure **au moins 1 test** par méthode publique.

#### ✅ Stack de test

- **Unit** : **Jest** + **ts-jest** (transpilation TypeScript)
- **Mocks** : `fetchMock` global (pas d'appels réseau réels)

#### 🎯 Exigences minimales

1. **1 test par méthode publique** ajoutée
2. Tests doivent être :
   - **Déterministes** (pas de flakiness)
   - Compatibles CI
   - Utilisant le mock `fetchMock` fourni

### 3. TypeScript strict

- [ ] Aucun `as any` dans `src/` (sauf `src/test.ts`)
- [ ] Imports avec extension `.js` dans `src/`
- [ ] Schémas Zod `.partial().catchall(z.any())`
- [ ] Interface dérivée du schéma : `extends z.infer<typeof Schema>`
- [ ] Fonctions `declare` typées avec JSDoc

### 4. Exports

- [ ] Nouvelle interface ajoutée dans `src/interfaces/index.ts`
- [ ] Nouveau module ajouté dans `DolibarrApi.class.ts`
- [ ] Nouveaux utils ajoutés dans `src/utils/index.ts`

### 5. Encodage & Documentation

- [ ] UTF-8 SANS BOM (tous les fichiers)
- [ ] JSDoc pour fonctions `declare` (paramètres + return)

### 6. 🔁 Cycle de release

Uniquement si la release est demandée par l'utilisateur.

- Mettre à jour `version` dans [package.json](../package.json)
- Mettre à jour [README.md](../README.md) si changement majeur
- Workflow publish :
  ```bash
  yarn test && yarn build && yarn test-dist  # publish:build
  npm publish --access public                 # publish:upload
  ```

---

## 🛠️ Utilisation des outils et extensions de contexte LLM

### 1. Context7 (docs libraries)

**Quand utiliser :**

- Pour retrouver des patterns Zod 4 ou API non documentées ici

```typescript
context7.resolveLibraryID("Zod")
context7.getLibraryDocs({
	context7CompatibleLibraryID: "/colinhacks/zod",
	topic: "object schema partial catchall",
	tokens: 5000,
})
```

### 2. Fetch Webpage (docs officielles)

**Quand utiliser :**

- Documentation Dolibarr API REST
- Specs TypeScript récentes

### 3. Semantic Search (codebase interne)

**Quand utiliser :**

- Recherche patterns existants dans le projet
- Trouver exemples similaires déjà implémentés
- Localiser fonctions/composants

---

## 🧠 Processus interne — Revue "Human-Quality"

Ce processus est une **annexe opérationnelle** à la règle  
**"Revue Human-Quality obligatoire"** (🟠 Règles importantes).

Lorsqu'une revue est requise, Copilot applique mentalement les étapes suivantes AVANT de finaliser une réponse :

### 1) Nettoyage

- Supprimer code mort, imports inutilisés, logs temporaires.
- Éviter wrappers, abstractions ou helpers prématurés.

### 2) Simplification & Lisibilité

- Réduire la complexité (fonctions courtes, early returns).
- Renommer pour refléter l'intention métier.
- Préférer la clarté à la "malignité" du code.

### 3) Robustesse & Conformité

- TypeScript strict sans contournement.
- Respecter le pattern `.partial().catchall(z.any())` pour les schémas.
- Cohérence avec les modules existants (même structure, même nommage).

Ce processus ne remplace PAS la règle principale,  
il en décrit uniquement l'exécution attendue.

---

## 📝 Workflow itératif (tâches complexes)

### Principe : Découpage étape par étape

**❌ INCORRECT** : Tout faire en une fois

```
1. Créer 5 interfaces + méthodes + tests + exports d'un coup
   → Risque : error llm length exceeded, erreurs en cascade
```

**✅ CORRECT** : Progression itérative, exemple :

```
1. Créer schéma Zod + interface dans interfaces/
2. Ajouter l'export dans interfaces/index.ts
3. Créer les méthodes dans methods/
4. Ajouter le module dans DolibarrApi.class.ts
5. Créer les tests dans tests/
6. Valider avec `yarn test; yarn build`
```

---

## 🚨 Erreurs courantes à éviter

### 1. Schémas & Interfaces

- ❌ Oublier `.partial()` sur un schéma (l'API Dolibarr ne garantit aucun champ)
- ❌ Oublier `.catchall(z.any())` (l'API peut retourner des champs non documentés)
- ❌ Typer strictement les propriétés (utiliser `z.any()` — c'est voulu)
- ❌ Oublier d'exporter dans `src/interfaces/index.ts`
- ❌ Créer une interface sans schéma Zod associé

### 2. Méthodes

- ❌ Ne pas utiliser les helpers `commonXxx` quand ils existent
- ❌ Oublier le paramètre `init?: RequestInit` sur les méthodes
- ❌ Oublier de typer le retour : `this.get<ReturnType>(...)`
- ❌ Ne pas ajouter le module dans `DolibarrApi.class.ts`
- ❌ Oublier la déclaration `declare function xxxTypes` avec JSDoc

### 3. TypeScript

- ❌ Utiliser `as any` dans `src/` (hors `test.ts`)
- ❌ Oublier l'extension `.js` dans les imports (`import ... from "./file.js"`)
- ❌ Ne pas lier la fonction avec `this: DolibarrApi` comme premier paramètre

### 4. Tests

- ❌ Oublier `global.fetch = fetchMock as jest.Mock`
- ❌ Appeler une vraie API dans les tests (toujours utiliser le mock)
- ❌ Ne pas tester chaque méthode publique du module

### 5. Build

- ❌ Introduire un import qui casse le dual format CJS/ESM
- ❌ Oublier de tester `yarn build` après modification

---

## 🎯 Objectifs de ces instructions

### Pour le LLM Copilot

1. **Réduire l'hallucination** : Templates et patterns explicites à cloner
2. **Imposer la rigueur** : Règles strictes avec exemples
3. **Structurer les sorties** : Patterns explicites pour chaque type d'ajout
4. **Intégrer les outils** : Context7, semantic_search
5. **Garantir la qualité** : Checklist validation avant commit

### Pour le développeur

1. **Cohérence maximale** : Même patterns partout (méthodes, interfaces, tests)
2. **Maintenabilité** : Code structuré et documenté
3. **Compatibilité** : Dual CJS/ESM, TypeScript strict
4. **Testabilité** : Tests obligatoires, build garanti

---

## ⚠️⚠️⚠️ **Important**

`Vu le nombre de fichiers à analyser, je vais adopter une approche plus efficace` : ❌ NON, il faut analyser chaque fichier individuellement pour ne pas avoir d'erreur llms (trop de tokens) !

`Je vais créer un script pour automatiser les modifications` : ❌ NON, les modifications doivent être manuelles pour garantir la qualité et éviter les erreurs.

`Je vais ignorer les erreurs mineures` : ❌ NON, les erreurs doivent TOUJOURS être corrigées avant de valider.

`Je vais utiliser des raccourcis pour gagner du temps` : ❌ NON, chaque étape doit être suivie scrupuleusement pour garantir la conformité aux règles.

---

> **Copilot, rappel final :**
>
> 1. Lis `🚨 Erreurs courantes à éviter` avant toute suggestion
> 2. En cas de doute, consulte les modules existants comme référence (`products.ts`, `Product.interfaces.ts`, `Products.test.ts`)
> 3. Ne jamais ajouter une méthode sans ajouter un test associé
> 4. Valide avec `yarn test; yarn build` avant de confirmer
> 5. Ne génère JAMAIS de code avec `as any` dans `src/` (hors `test.ts`)
> 6. Après chaque ajout de code, appliquer la **Revue "Human-Quality" obligatoire**
> 7. Toujours cloner les templates existants pour créer de nouveaux fichiers
