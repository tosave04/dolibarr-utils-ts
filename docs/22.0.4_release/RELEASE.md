# 📦 Release Notes — @tosave04/dolibarr-utils-ts

> Historique des modifications majeures par phase.

---

## Phase 4 — Modules optionnels (Mars 2026)

### 🆕 2 nouveaux modules

| Module | Endpoint | Méthodes | Schéma Zod | Tests |
|---|---|---|---|---|
| **webhook** | `/webhook` | 6 | `WebhookTarget.interfaces.ts` | ✅ |
| **zapier** | `/zapier` | 5 | `ZapierHook.interfaces.ts` | ✅ |

### Détail des endpoints

#### `webhook` (6 méthodes)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `list` | GET | `webhook` |
| `getById` | GET | `webhook/{id}` |
| `create` | POST | `webhook` |
| `update` | PUT | `webhook/{id}` |
| `delete` | DELETE | `webhook/{id}` |
| `listTriggers` | GET | `webhook/triggers` |

#### `zapier` (5 méthodes)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `list` | GET | `zapier/hooks` |
| `getById` | GET | `zapier/hooks/{id}` |
| `create` | POST | `zapier/hook` |
| `delete` | DELETE | `zapier/hook/{id}` |
| `getModulesChoices` | GET | `zapier/getmoduleschoices` |

### 📊 Statistiques

| Métrique | Avant | Après |
|---|---|---|
| Tests | 521 | **534** |
| Test suites | 44 | **46** |
| Modules couverts | 41 (95%) | **44 (100%)** |
| Build | CJS + ESM + DTS | CJS + ESM + DTS |

---

## Phase 5.1 — Audit & Implémentation endpoints manquants (Mars 2026)

### 🔍 Audit complet

Comparaison systématique des 41 modules TypeScript avec le code source PHP de Dolibarr v22.0.4 ([GitHub tag 22.0.4](https://github.com/Dolibarr/dolibarr/tree/22.0.4)).

- **33 modules** confirmés complets (aucun endpoint manquant)
- **7 modules** avec endpoints manquants identifiés (~32 endpoints)
- **1 module custom** (`eventattendees`) sans API PHP correspondante dans Dolibarr v22.0.4

### 🆕 Endpoints ajoutés (31 total)

#### `orders` (1 endpoint + 1 bugfix)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `getLine` | GET | `orders/{id}/lines/{lineid}` |

- **Bugfix** : Correction typo `$orders/${id}/settodraft` → `orders/${id}/settodraft` dans `setToDraft`

#### `invoices` (1 endpoint)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `createFromContract` | POST | `invoices/createfromcontract/{contractid}` |

#### `members` (1 endpoint)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `getByThirdpartyAccounts` | GET | `members/thirdparty/accounts/{site}/{key_account}` |

#### `bankaccounts` (4 endpoints)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `getLineLinks` | GET | `bankaccounts/{id}/lines/{line_id}/links` |
| `updateLine` | PUT | `bankaccounts/{id}/lines/{line_id}` |
| `deleteLine` | DELETE | `bankaccounts/{id}/lines/{line_id}` |
| `getBalance` | GET | `bankaccounts/{id}/balance` |

#### `users` (6 endpoints)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `setPassword` | GET | `users/{id}/setPassword` |
| `getNotifications` | GET | `users/{id}/notifications` |
| `createNotification` | POST | `users/{id}/notifications` |
| `createNotificationByCode` | POST | `users/{id}/notificationsbycode/{code}` |
| `deleteNotification` | DELETE | `users/{id}/notifications/{notification_id}` |
| `updateNotification` | PUT | `users/{id}/notifications/{notification_id}` |

#### `thirdparties` (8 endpoints)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `addRepresentative` | POST | `thirdparties/{id}/representative/{representative_id}` |
| `deleteRepresentative` | DELETE | `thirdparties/{id}/representative/{representative_id}` |
| `getNotifications` | GET | `thirdparties/{id}/notifications` |
| `createNotification` | POST | `thirdparties/{id}/notifications` |
| `createNotificationByCode` | POST | `thirdparties/{id}/notificationsbycode/{code}` |
| `deleteNotification` | DELETE | `thirdparties/{id}/notifications/{notification_id}` |
| `updateNotification` | PUT | `thirdparties/{id}/notifications/{notification_id}` |
| `getByAccounts` | GET | `thirdparties/accounts/{site}/{key_account}` |

#### `setup` (10 endpoints)

| Méthode | HTTP | Endpoint |
|---|---|---|
| `actionTriggersList` | GET | `setup/actiontriggers` |
| `regionsList` | GET | `setup/dictionary/regions` |
| `getRegion` | GET | `setup/dictionary/regions/{id}` |
| `getRegionByCode` | GET | `setup/dictionary/regions/byCode/{code}` |
| `getConfs` | GET | `setup/conf` |
| `incotermsList` | GET | `setup/dictionary/incoterms` |
| `deleteExtrafield` | DELETE | `setup/extrafields/{elementtype}/{attrname}` |
| `getExtrafield` | GET | `setup/extrafields/{elementtype}/{attrname}` |
| `createExtrafield` | POST | `setup/extrafields/{elementtype}/{attrname}` |
| `updateExtrafield` | PUT | `setup/extrafields/{elementtype}/{attrname}` |

### 📊 Statistiques

| Métrique | Avant | Après |
|---|---|---|
| Tests | 490 | **521** |
| Test suites | 44 | 44 |
| Endpoints couverts | ~95% | **~100%** |
| Build | CJS + ESM + DTS | CJS + ESM + DTS |

---

## Phase 3 — Modules spécialisés (Juillet 2025)

### 🆕 12 nouveaux modules

| Module | Endpoint | Méthodes | Schéma Zod | Tests |
|---|---|---|---|---|
| **boms** | `/boms` | 9 | `Bom.interfaces.ts` | ✅ |
| **mos** | `/mos` | 7 | `Mo.interfaces.ts` | ✅ |
| **receptions** | `/receptions` | 8 | `Reception.interfaces.ts` | ✅ |
| **multicurrencies** | `/multicurrencies` | 8 | `MultiCurrency.interfaces.ts` | ✅ |
| **salaries** | `/salaries` | 8 | `Salary.interfaces.ts` | ✅ |
| **partnerships** | `/partnerships` | 5 | `Partnership.interfaces.ts` | ✅ |
| **recruitments** | `/recruitments` | 10 | `Recruitment.interfaces.ts` | ✅ |
| **knowledgemanagement** | `/knowledgemanagement` | 8 | `KnowledgeRecord.interfaces.ts` | ✅ |
| **eventattendees** | `/eventattendees` | 5 | `EventAttendee.interfaces.ts` | ✅ |
| **accountancy** | `/accountancy` | 1 | N/A | ✅ |
| **workstations** | `/workstations` | 3 | `Workstation.interfaces.ts` | ✅ |
| **objectlinks** | `/objectlinks` | 5 | `ObjectLink.interfaces.ts` | ✅ |

---

## Phase 2 — Modules métier courants (Juillet 2025)

### 🆕 5 nouveaux modules (+1 couvert)

| Module | Endpoint | Méthodes | Schéma Zod | Tests |
|---|---|---|---|---|
| **supplierproposals** | `/supplier_proposals` | 5 | `SupplierProposal.interfaces.ts` | ✅ |
| **expensereports** | `/expensereports` | 12 | `ExpenseReport.interfaces.ts` | ✅ |
| **interventions** | `/interventions` | 9 | `Intervention.interfaces.ts` | ✅ |
| **donations** | `/donations` | 6 | `Donation.interfaces.ts` | ✅ |
| **subscriptions** | `/subscriptions` | 5 | `Subscription.interfaces.ts` | ✅ |
| **memberstypes** | N/A | N/A | N/A | Couvert par `members` |

---

## Phase 1 — Modules business critiques (Juillet 2025)

### 🆕 6 nouveaux modules

| Module | Endpoint | Méthodes | Schéma Zod | Tests |
|---|---|---|---|---|
| **contracts** | `/contracts` | 13 | `Contract.interfaces.ts` | ✅ |
| **projects** | `/projects` | 11 | `Project.interfaces.ts` | ✅ |
| **tasks** | `/tasks` | 10 | `Task.interfaces.ts` | ✅ |
| **members** | `/members` | 17 | `Member.interfaces.ts` | ✅ |
| **supplierorders** | `/supplierorders` | 12 | `SupplierOrder.interfaces.ts` | ✅ |
| **supplierinvoices** | `/supplierinvoices` | 13 | `SupplierInvoice.interfaces.ts` | ✅ |

---

## Modules préexistants (v1.x)

Les 18 modules suivants étaient déjà implémentés avant les phases de roadmap :

`agendaevents`, `bankaccounts`, `categories`, `contacts`, `documents`, `invoices`, `login`, `orders`, `products`, `proposals`, `setup`, `shipments`, `status`, `stockmovements`, `thirdparties`, `tickets`, `users`, `warehouses`

---

## Résumé global

| Phase | Modules ajoutés | Tests ajoutés | Date |
|---|---|---|---|
| v1.x (initial) | 18 modules | ~200 tests | — |
| Phase 1 | +6 modules | +76 tests | Juillet 2025 |
| Phase 2 | +5 modules (+1 couvert) | +37 tests | Juillet 2025 |
| Phase 3 | +12 modules | +77 tests | Juillet 2025 |
| Phase 4 | +2 modules | +13 tests | Mars 2026 |
| Phase 5.1 | +31 endpoints | +31 tests | Mars 2026 |
| **Total** | **44 modules** | **534 tests** | — |
