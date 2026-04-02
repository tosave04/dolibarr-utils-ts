# 📋 Dolibarr REST API — Liste complète des modules (v22.0.4)

> **Source** : [github.com/Dolibarr/dolibarr (tag 22.0.4)](https://github.com/Dolibarr/dolibarr/tree/22.0.4)
> **Dernière mise à jour** : Mars 2026 (Phase 4 — Couverture 100% modules + Phase 5.2 — Typage strict en cours)

Ce document recense **tous les modules REST API** exposés par Dolibarr v22.0.4 et leur état d'implémentation dans `@tosave04/dolibarr-utils-ts`.

---

## Légende

| Symbole | Signification |
|---------|---------------|
| ✅ | Implémenté |
| ⚠️ | Partiel (implémenté mais incomplet) |
| ❌ | Non implémenté |
| 🔒 | Module interne / non pertinent pour wrapper |

---

## 1. Modules Core (htdocs/api/class/)

| Module API | Fichier PHP | Méthodes | Schéma Zod | Schéma typé | Tests | Notes |
|---|---|---|---|---|---|---|
| **login** | `api_login.class.php` | ✅ | N/A | N/A | ✅ | Authentification par credentials |
| **status** | `api_status.class.php` | ✅ | N/A | N/A | ✅ | Ping / état du serveur |
| **documents** | `api_documents.class.php` | ✅ | ⚠️ | ✅ | ✅ | Document + DocumentContent déjà typés |
| **setup** | `api_setup.class.php` | ✅ | ⚠️ | ⚠️ | ✅ | Dictionnaires typés, ExtraField partiellement |
| **access** | `api_access.class.php` | 🔒 | 🔒 | 🔒 | 🔒 | Contrôle d'accès interne |
| **objectlinks** | `api_objectlinks.class.php` | ✅ | ✅ | ❌ | ✅ | 7 z.any() à typer |

---

## 2. Modules métier implémentés

| Module API | Fichier PHP | Endpoint REST | Méthodes | Schéma Zod | Schéma typé | Tests |
|---|---|---|---|---|---|---|
| **agendaevents** | `api_agendaevents.class.php` | `/agendaevents` | ✅ | ✅ | ❌ | ✅ |
| **bankaccounts** | `api_bankaccounts.class.php` | `/bankaccounts` | ✅ | ✅ | ❌ | ✅ |
| **categories** | `api_categories.class.php` | `/categories` | ✅ | ✅ | ❌ | ✅ |
| **contacts** | `api_contacts.class.php` | `/contacts` | ✅ | ✅ | ❌ | ✅ |
| **invoices** | `api_invoices.class.php` | `/invoices` | ✅ | ✅ | ❌ | ✅ |
| **orders** | `api_orders.class.php` | `/orders` | ✅ | ✅ | ❌ | ✅ |
| **products** | `api_products.class.php` | `/products` | ✅ | ✅ | ❌ | ✅ |
| **proposals** | `api_proposals.class.php` | `/proposals` | ✅ | ✅ | ❌ | ✅ |
| **shipments** | `api_shipments.class.php` | `/shipments` | ✅ | ✅ | ❌ | ✅ |
| **stockmovements** | `api_stockmovements.class.php` | `/stockmovements` | ✅ | ✅ | ❌ | ✅ |
| **thirdparties** | `api_thirdparties.class.php` | `/thirdparties` | ✅ | ✅ | ❌ | ✅ |
| **tickets** | `api_tickets.class.php` | `/tickets` | ✅ | ✅ | ❌ | ✅ |
| **users** | `api_users.class.php` | `/users` | ✅ | ✅ | ❌ | ✅ |
| **warehouses** | `api_warehouses.class.php` | `/warehouses` | ✅ | ✅ | ❌ | ✅ |
| **contracts** | `api_contracts.class.php` | `/contracts` | ✅ | ✅ | ❌ | ✅ |
| **projects** | `api_projects.class.php` | `/projects` | ✅ | ✅ | ❌ | ✅ |
| **tasks** | `api_tasks.class.php` | `/tasks` | ✅ | ✅ | ❌ | ✅ |
| **members** | `api_members.class.php` | `/members` | ✅ | ✅ | ❌ | ✅ |
| **supplierorders** | `api_supplier_orders.class.php` | `/supplierorders` | ✅ | ✅ | ❌ | ✅ |
| **supplierinvoices** | `api_supplier_invoices.class.php` | `/supplierinvoices` | ✅ | ✅ | ❌ | ✅ |
| **supplierproposals** | `api_supplier_proposals.class.php` | `/supplier_proposals` | ✅ | ✅ | ❌ | ✅ |
| **expensereports** | `api_expensereports.class.php` | `/expensereports` | ✅ | ✅ | ❌ | ✅ |
| **interventions** | `api_interventions.class.php` | `/interventions` | ✅ | ✅ | ❌ | ✅ |
| **donations** | `api_donations.class.php` | `/donations` | ✅ | ✅ | ❌ | ✅ |
| **subscriptions** | `api_subscriptions.class.php` | `/subscriptions` | ✅ | ✅ | ❌ | ✅ |
| **boms** | `api_boms.class.php` | `/boms` | ✅ | ✅ | ❌ | ✅ |
| **mos** | `api_mos.class.php` | `/mos` | ✅ | ✅ | ❌ | ✅ |
| **receptions** | `api_receptions.class.php` | `/receptions` | ✅ | ✅ | ❌ | ✅ |
| **multicurrencies** | `api_multicurrencies.class.php` | `/multicurrencies` | ✅ | ✅ | ❌ | ✅ |
| **salaries** | `api_salaries.class.php` | `/salaries` | ✅ | ✅ | ❌ | ✅ |
| **partnerships** | `api_partnerships.class.php` | `/partnerships` | ✅ | ✅ | ❌ | ✅ |
| **recruitments** | `api_recruitments.class.php` | `/recruitments` | ✅ | ✅ | ❌ | ✅ |
| **knowledgemanagement** | `api_knowledgemanagement.class.php` | `/knowledgemanagement` | ✅ | ✅ | ❌ | ✅ |
| **eventattendees** | `api_eventattendees.class.php` | `/eventattendees` | ✅ | ✅ | ❌ | ✅ |
| **accountancy** | `api_accountancy.class.php` | `/accountancy` | ✅ | N/A | N/A | ✅ |
| **workstations** | `api_workstations.class.php` | `/workstations` | ✅ | ✅ | ❌ | ✅ |
| **webhook** | `api_webhook.class.php` | `/webhook` | ✅ | ✅ | ❌ | ✅ |
| **zapier** | `api_zapier.class.php` | `/zapier` | ✅ | ✅ | ❌ | ✅ |

---

## 3. Modules métier NON implémentés

| Module API | Fichier PHP | Endpoint REST | Méthodes | Schéma Zod | Tests | Priorité |
|---|---|---|---|---|---|---|
| **memberstypes** | `api_memberstypes.class.php` | `/memberstypes` | ⚠️ | ⚠️ | ⚠️ | Couvert par module `members` (listTypes, getType, createType, updateType, deleteType) |

---

## 4. Modules externes (hors API Dolibarr standard)

| Module | Fichier méthode | Endpoint REST | Méthodes | Schéma Zod | Tests | Notes |
|---|---|---|---|---|---|---|
| **savtosave** | `external/savtosave.ts` | `/savtosave` | ✅ | N/A | N/A | Module SAV custom |

---

## 5. Modules Dolibarr SANS API REST (v22.0.4)

Ces modules existent dans Dolibarr mais n'exposent pas d'API REST :

| Module | Répertoire | Raison |
|---|---|---|
| Holidays (Congés) | `htdocs/holiday/class/` | Pas de fichier `api_*.class.php` |
| HRM | `htdocs/hrm/class/` | Pas de fichier `api_*.class.php` |
| Assets (Immobilisations) | `htdocs/asset/class/` | Pas de fichier `api_*.class.php` |
| Variants (Attributs produit) | `htdocs/variants/class/` | Pas de fichier `api_*.class.php` |
| Loans (Emprunts) | `htdocs/loan/class/` | Pas de fichier `api_*.class.php` |
| Resources | `htdocs/resource/class/` | Pas de fichier `api_*.class.php` |
| ECM (GED) | `htdocs/ecm/class/` | Pas de fichier `api_*.class.php` |
| BookCal (Calendrier) | `htdocs/bookcal/class/` | Pas de fichier `api_*.class.php` |

---

## 6. Statistiques de couverture

| Métrique | Valeur |
|---|---|
| **Total modules API Dolibarr v22.0.4** | 44 (hors `access`) |
| **Modules implémentés** | 44 (+ memberstypes couvert par members) |
| **Modules non implémentés** | 0 |
| **Couverture modules** | **100%** |
| **Couverture endpoints** | **100%** (audit complet Phase 5.1 + Phase 4) |
| **Tests** | 534 tests, 46 suites |
| **Schémas Zod typés** | 2/40 (Document, DocumentContent) — Phase 5.2 en cours |
| **z.any() restants** | ~1200 propriétés à typer |
| **Objectif** | **100% modules ✅ — 100% typage strict ⬜** |

### Détail par priorité (modules non implémentés)

| Priorité | Nombre | Modules |
|---|---|---|
| 🔴 Haute | 0 | ~~contracts, projects, tasks, members, supplierorders, supplierinvoices~~ ✅ |
| 🟠 Moyenne | 0 | ~~supplierproposals, expensereports, interventions, donations, subscriptions, memberstypes~~ ✅ |
| 🟡 Basse | 0 | ~~boms, mos, receptions, multicurrencies, salaries, partnerships, recruitments, knowledgemanagement, eventattendees, accountancy, workstations, objectlinks~~ ✅ |
| ⚪ Optionnel | 0 | ~~webhook, zapier~~ ✅ |

---

## 7. Endpoints typiques par module

Chaque module API Dolibarr expose généralement les endpoints suivants :

| Endpoint | Méthode HTTP | Description | Helper `DolibarrApi` |
|---|---|---|---|
| `GET /{module}` | GET | Lister les objets | `commonList` |
| `POST /{module}` | POST | Créer un objet | `commonCreate` |
| `GET /{module}/{id}` | GET | Obtenir par ID | `commonGetById` |
| `PUT /{module}/{id}` | PUT | Mettre à jour | `commonUpdate` |
| `DELETE /{module}/{id}` | DELETE | Supprimer | `commonDelete` |
| `POST /{module}/{id}/validate` | POST | Valider | `commonValidate` |
| `POST /{module}/{id}/settodraft` | POST | Remettre en brouillon | `commonSetToDraft` |
| `POST /{module}/{id}/close` | POST | Clôturer | `commonClose` |
| `GET /{module}/{id}/lines` | GET | Obtenir les lignes | `commonGetLines` |
| `POST /{module}/{id}/line` | POST | Ajouter une ligne | `commonAddLine` |
| `PUT /{module}/{id}/lines/{lineid}` | PUT | Modifier une ligne | `commonUpdateLine` |
| `DELETE /{module}/{id}/lines/{lineid}` | DELETE | Supprimer une ligne | `commonDeleteLine` |
| `POST /{module}/{id}/contact/{contactid}/{type}` | POST | Lier un contact | `commomLinkContact` |
| `DELETE /{module}/{id}/contact/{contactid}/{type}` | DELETE | Délier un contact | `commonUnlinkContact` |
| `GET /{module}/ref/{ref}` | GET | Obtenir par référence | `commonGetByRef` |
| `GET /{module}/ref_ext/{ref_ext}` | GET | Obtenir par réf. externe | `commonGetByRefExt` |
| `GET /{module}/email/{email}` | GET | Obtenir par email | `commonGetByEmail` |

> **Note** : Tous les modules n'exposent pas tous ces endpoints. Certains modules ont des endpoints spécifiques supplémentaires (ex: `products/{id}/subproducts`, `thirdparties/{id}/bankaccounts`, etc.).
