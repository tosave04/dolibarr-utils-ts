# 🗺️ ROADMAP — Couverture 100% API REST Dolibarr v22.0.4

> **Objectif** : Implémenter tous les modules de l'API REST Dolibarr v22.0.4 avec schémas Zod, méthodes typées et tests.
> **État actuel** : 44/44 modules (100%) — 534 tests, 46 suites, couverture endpoints 100%
> **Référence** : [REST_API_LIST.md](./REST_API_LIST.md)

---

## Phase 1 — Modules business critiques 🔴

> **Objectif** : Couvrir les modules essentiels pour un usage ERP complet (achats, projets, contrats, adhérents).

| # | Module | Endpoint | Schéma Zod | Méthodes | Tests | Statut |
|---|---|---|---|---|---|---|
| 1.1 | **contracts** | `/contracts` | `Contract.interfaces.ts` | `contracts.ts` | `Contracts.test.ts` | ✅ Done |
| 1.2 | **projects** | `/projects` | `Project.interfaces.ts` | `projects.ts` | `Projects.test.ts` | ✅ Done |
| 1.3 | **tasks** | `/tasks` | `Task.interfaces.ts` | `tasks.ts` | `Tasks.test.ts` | ✅ Done |
| 1.4 | **members** | `/members` | `Member.interfaces.ts` | `members.ts` | `Members.test.ts` | ✅ Done |
| 1.5 | **supplierorders** | `/supplierorders` | `SupplierOrder.interfaces.ts` | `supplierorders.ts` | `SupplierOrders.test.ts` | ✅ Done |
| 1.6 | **supplierinvoices** | `/supplierinvoices` | `SupplierInvoice.interfaces.ts` | `supplierinvoices.ts` | `SupplierInvoices.test.ts` | ✅ Done |

### Livrables Phase 1

- [x] 6 fichiers schéma Zod + interface dans `src/interfaces/`
- [x] 6 fichiers méthodes dans `src/methods/`
- [x] 6 fichiers tests dans `tests/`
- [x] Exports dans `src/interfaces/index.ts`
- [x] Modules dans `DolibarrApi.class.ts`
- [x] `yarn test && yarn build && yarn test-dist` ✅

---

## Phase 2 — Modules métier courants 🟠

> **Objectif** : Compléter les modules de gestion courante (fournisseurs, dépenses, interventions, adhésions).

| # | Module | Endpoint | Schéma Zod | Méthodes | Tests | Statut |
|---|---|---|---|---|---|---|
| 2.1 | **supplierproposals** | `/supplier_proposals` | `SupplierProposal.interfaces.ts` | `supplierproposals.ts` | `SupplierProposals.test.ts` | ✅ Done |
| 2.2 | **expensereports** | `/expensereports` | `ExpenseReport.interfaces.ts` | `expensereports.ts` | `ExpenseReports.test.ts` | ✅ Done |
| 2.3 | **interventions** | `/interventions` | `Intervention.interfaces.ts` | `interventions.ts` | `Interventions.test.ts` | ✅ Done |
| 2.4 | **donations** | `/donations` | `Donation.interfaces.ts` | `donations.ts` | `Donations.test.ts` | ✅ Done |
| 2.5 | **subscriptions** | `/subscriptions` | `Subscription.interfaces.ts` | `subscriptions.ts` | `Subscriptions.test.ts` | ✅ Done |
| 2.6 | **memberstypes** | `/memberstypes` | N/A | N/A | N/A | ✅ Couvert par `members` |

### Livrables Phase 2

- [x] 5 fichiers schéma Zod + interface dans `src/interfaces/` (memberstypes déjà couvert par members)
- [x] 5 fichiers méthodes dans `src/methods/`
- [x] 5 fichiers tests dans `tests/`
- [x] Exports et modules enregistrés
- [x] `yarn test && yarn build && yarn test-dist` ✅

---

## Phase 3 — Modules spécialisés 🟡

> **Objectif** : Ajouter les modules industriels, logistiques et de niche.

| # | Module | Endpoint | Schéma Zod | Méthodes | Tests | Statut |
|---|---|---|---|---|---|---|
| 3.1 | **boms** | `/boms` | `Bom.interfaces.ts` | `boms.ts` | `Boms.test.ts` | ✅ Done |
| 3.2 | **mos** | `/mos` | `Mo.interfaces.ts` | `mos.ts` | `Mos.test.ts` | ✅ Done |
| 3.3 | **receptions** | `/receptions` | `Reception.interfaces.ts` | `receptions.ts` | `Receptions.test.ts` | ✅ Done |
| 3.4 | **multicurrencies** | `/multicurrencies` | `MultiCurrency.interfaces.ts` | `multicurrencies.ts` | `MultiCurrencies.test.ts` | ✅ Done |
| 3.5 | **salaries** | `/salaries` | `Salary.interfaces.ts` | `salaries.ts` | `Salaries.test.ts` | ✅ Done |
| 3.6 | **partnerships** | `/partnerships` | `Partnership.interfaces.ts` | `partnerships.ts` | `Partnerships.test.ts` | ✅ Done |
| 3.7 | **recruitments** | `/recruitments` | `Recruitment.interfaces.ts` | `recruitments.ts` | `Recruitments.test.ts` | ✅ Done |
| 3.8 | **knowledgemanagement** | `/knowledgemanagement` | `KnowledgeRecord.interfaces.ts` | `knowledgemanagement.ts` | `KnowledgeManagement.test.ts` | ✅ Done |
| 3.9 | **eventattendees** | `/eventattendees` | `EventAttendee.interfaces.ts` | `eventattendees.ts` | `EventAttendees.test.ts` | ✅ Done |
| 3.10 | **accountancy** | `/accountancy` | N/A | `accountancy.ts` | `Accountancy.test.ts` | ✅ Done |
| 3.11 | **workstations** | `/workstations` | `Workstation.interfaces.ts` | `workstations.ts` | `Workstations.test.ts` | ✅ Done |
| 3.12 | **objectlinks** | `/objectlinks` | `ObjectLink.interfaces.ts` | `objectlinks.ts` | `ObjectLinks.test.ts` | ✅ Done |

### Livrables Phase 3

- [x] 11 fichiers schéma Zod + interface dans `src/interfaces/` (accountancy n'a pas de schéma — export uniquement)
- [x] 12 fichiers méthodes dans `src/methods/`
- [x] 12 fichiers tests dans `tests/`
- [x] Exports et modules enregistrés
- [x] `yarn test && yarn build && yarn test-dist` ✅

---

## Phase 4 — Modules optionnels ⚪

> **Objectif** : Intégrations tierces (Zapier, Webhook).

| # | Module | Endpoint | Schéma Zod | Méthodes | Tests | Statut |
|---|---|---|---|---|---|---|
| 4.1 | **webhook** | `/webhook` | `WebhookTarget.interfaces.ts` | `webhook.ts` | `Webhook.test.ts` | ✅ Done |
| 4.2 | **zapier** | `/zapier` | `ZapierHook.interfaces.ts` | `zapier.ts` | `Zapier.test.ts` | ✅ Done |

### Livrables Phase 4

- [x] 2 fichiers schéma Zod + interface dans `src/interfaces/`
- [x] 2 fichiers méthodes dans `src/methods/`
- [x] 2 fichiers tests dans `tests/`
- [x] Exports dans `src/interfaces/index.ts`
- [x] Modules dans `DolibarrApi.class.ts`
- [x] `yarn test && yarn build && yarn test-dist` ✅

---

## Phase 5 — Consolidation et amélioration ♻️

> **Objectif** : Améliorer la qualité des modules existants et de la bibliothèque.

| # | Tâche | Description | Statut |
|---|---|---|---|
| 5.1 | **Audit des endpoints existants** | Vérifier que chaque module implémenté couvre tous les endpoints disponibles dans v22.0.4. Audit complet (41 modules comparés au source PHP) + implémentation de 31 endpoints manquants sur 7 modules. | ✅ Done |
| 5.2 | **Typage strict des schémas Zod** | Remplacer tous les `z.any()` par des types précis (`z.string()`, `z.number()`, etc.) en se basant sur le code source PHP Dolibarr v22.0.4. Voir détail ci-dessous. ~1200 `z.any()` remplacés dans 44+ fichiers. | ✅ Done |
| 5.3 | **Documentation JSDoc** | Compléter les JSDoc des fonctions `declare` pour tous les modules. 43/43 fichiers méthodes documentés avec `@param` et `@return`. | ✅ Done |
| 5.4 | **Tests de couverture** | Vérifier que chaque méthode publique a au moins 1 test. 44/44 modules à 100% — 534 tests, 46 suites. | ✅ Done |
| 5.5 | **Mise à jour du README** | Documenter les 44 modules, features (typage strict, Zod 4, JSDoc, 534 tests), compatibilité v22.0.4. | ✅ Done |
| 5.6 | **Bump version** | Passer en version majeure (v2.0.0) pour marquer la compatibilité v22.0.4 | ⬜ À faire |

### Livrables Phase 5.1 — Audit + Implémentation

- [x] Audit complet des 41 modules TS vs source PHP Dolibarr v22.0.4
- [x] 33 modules confirmés complets (aucun endpoint manquant)
- [x] 31 endpoints ajoutés sur 7 modules :
  - `orders` : `getLine` + correction bug typo `$orders`
  - `invoices` : `createFromContract`
  - `members` : `getByThirdpartyAccounts`
  - `bankaccounts` : `getLineLinks`, `updateLine`, `deleteLine`, `getBalance`
  - `users` : `setPassword`, `getNotifications`, `createNotification`, `createNotificationByCode`, `deleteNotification`, `updateNotification`
  - `thirdparties` : `addRepresentative`, `deleteRepresentative`, `getNotifications`, `createNotification`, `createNotificationByCode`, `deleteNotification`, `updateNotification`, `getByAccounts`
  - `setup` : `actionTriggersList`, `regionsList`, `getRegion`, `getRegionByCode`, `getConfs`, `incotermsList`, `deleteExtrafield`, `getExtrafield`, `createExtrafield`, `updateExtrafield`
- [x] 31 tests ajoutés (521 total)
- [x] `yarn test && yarn build && yarn test-dist` ✅

### Plan Phase 5.2 — Typage strict des schémas Zod (élimination de `z.any()`)

> **Objectif** : Remplacer les ~1200 `z.any()` par des types Zod précis (`z.string()`, `z.number()`, `z.union()`, `z.array()`, etc.) basés sur l'analyse du code source PHP Dolibarr v22.0.4.
> **Scope** : ~44 fichiers interfaces contenant des propriétés `z.any()`.
> **Contrainte** : `.partial().catchall(z.any())` reste en place (champs non documentés tolérés).
> **Source de vérité** : Classes PHP Dolibarr (`htdocs/*/class/*.class.php`) + fichiers API (`api_*.class.php`).

#### Étape 5.2.A — Préparation

| # | Tâche | Détail | Statut |
|---|---|---|---|
| A1 | Mise à jour ROADMAP | Ce plan détaillé | ✅ Done |
| A2 | Mise à jour REST_API_LIST.md | Colonne "Schéma typé" par module | ✅ Done |

#### Étape 5.2.B — Recherche documentaire et banque de données (`docs/`)

> Créer un dossier `docs/` contenant un fichier source par module Dolibarr, documentant la structure exacte de chaque propriété PHP (nom, type SQL, type PHP, nullable, commentaire) extraite des classes Dolibarr.

| # | Tâche | Fichiers cibles | Source PHP | Statut |
|---|---|---|---|---|
| B1 | **Objets partagés** | `docs/Line.md`, `docs/CommonObject.md` | `commonobject.class.php`, `commonobjectline.class.php` | ⏭️ Skippé |
| B2 | **Tiers & Contacts** | `docs/Thirdparty.md`, `docs/Contact.md` | `societe.class.php`, `contact.class.php` | ⏭️ Skippé |
| B3 | **Produits** | `docs/Product.md` | `product.class.php` | ⏭️ Skippé |
| B4 | **Commercial (vente)** | `docs/Proposal.md`, `docs/Order.md`, `docs/Invoice.md` | `propal.class.php`, `commande.class.php`, `facture.class.php` | ⏭️ Skippé |
| B5 | **Commercial (achat)** | `docs/SupplierProposal.md`, `docs/SupplierOrder.md`, `docs/SupplierInvoice.md` | `supplier_proposal.class.php`, `fournisseur.commande.class.php`, `fournisseur.facture.class.php` | ⏭️ Skippé |
| B6 | **Projets & Tâches** | `docs/Project.md`, `docs/Task.md` | `project.class.php`, `task.class.php` | ⏭️ Skippé |
| B7 | **Logistique** | `docs/Shipment.md`, `docs/Reception.md`, `docs/Warehouse.md`, `docs/StockMovement.md` | `expedition.class.php`, `reception.class.php`, `entrepot.class.php`, `mouvementstock.class.php` | ⏭️ Skippé |
| B8 | **Comptabilité & Banque** | `docs/BankAccount.md`, `docs/BankAccountLine.md`, `docs/Salary.md` | `account.class.php`, `salary.class.php` | ⏭️ Skippé |
| B9 | **RH & Membres** | `docs/Member.md`, `docs/ExpenseReport.md`, `docs/User.md`, `docs/Group.md` | `adherent.class.php`, `expensereport.class.php`, `user.class.php`, `usergroup.class.php` | ⏭️ Skippé |
| B10 | **Contrats & Interventions** | `docs/Contract.md`, `docs/Intervention.md` | `contrat.class.php`, `fichinter.class.php` | ⏭️ Skippé |
| B11 | **Agenda & Tickets** | `docs/AgendaEvent.md`, `docs/Ticket.md`, `docs/EventAttendee.md` | `actioncomm.class.php`, `ticket.class.php` | ⏭️ Skippé |
| B12 | **Production** | `docs/Bom.md`, `docs/Mo.md`, `docs/Workstation.md` | `bom.class.php`, `mo.class.php`, `workstation.class.php` | ⏭️ Skippé |
| B13 | **Divers** | `docs/Donation.md`, `docs/Subscription.md`, `docs/Partnership.md`, `docs/MultiCurrency.md`, `docs/Recruitment.md`, `docs/KnowledgeRecord.md`, `docs/ObjectLink.md`, `docs/Category.md` | Classes respectives | ⏭️ Skippé |
| B14 | **Modules légers** | `docs/WebhookTarget.md`, `docs/ZapierHook.md`, `docs/Pdf.md`, `docs/ExtraField.md` | Classes respectives | ⏭️ Skippé |

#### Étape 5.2.C — Mise à jour des interfaces (par lot)

> Chaque lot met à jour les fichiers `.interfaces.ts` en remplaçant `z.any()` par les types Zod corrects issus de la banque `docs/`. Build + test après chaque lot.

| # | Lot | Interfaces | z.any() estimé | Statut |
|---|---|---|---|---|
| C1 | **Objets partagés** | `Line`, `LinkedObjectsIds`, `ContactsIds` | ~100 | ✅ Done |
| C2 | **Tiers & Contacts** | `Thirdparty`, `Contact`, `Company` | ~310 | ✅ Done |
| C3 | **Produits** | `Product`, `Warehouse`, `StockMovement` | ~90 | ✅ Done |
| C4 | **Documents vente** | `Proposal`, `Order`, `Invoice` | ~250 | ✅ Done |
| C5 | **Documents achat** | `SupplierProposal`, `SupplierOrder`, `SupplierInvoice` | ~255 | ✅ Done |
| C6 | **Contrats & Interventions** | `Contract`, `Intervention` | ~130 | ✅ Done |
| C7 | **Projets & Tâches** | `Project`, `Task` | ~130 | ✅ Done |
| C8 | **Banque** | `BankAccount`, `BankAccountLine` | ~135 | ✅ Done |
| C9 | **Membres** | `Member`, `MemberType`, `Subscription`, `Donation` | ~100 | ✅ Done |
| C10 | **Agenda** | `AgendaEvent`, `EventAttendee`, `EventType` | ~103 | ✅ Done |
| C11 | **Expéditions** | `ExpenseReport`, `ShipmentLine`, `Shipment`, `Reception` | ~200 | ✅ Done |
| C12 | **Classement & Docs** | `Category`, `Document`, `KnowledgeRecord` | ~50 | ✅ Done |
| C13 | **Production** | `Bom`, `Mo`, `Workstation`, `Recruitment` | ~103 | ✅ Done |
| C14 | **Restants** | `Salary`, `Ticket`, `Partnership`, `MultiCurrency`, `ObjectLink`, `Pdf`, `ExtraField`, `ZapierHook`, `WebhookTarget`, `User`, `Group` | ~470 | ✅ Done |

#### Étape 5.2.D — Audit final et polish

| # | Tâche | Détail | Statut |
|---|---|---|---|
| D1 | **Grep z.any() résiduel** | Vérifier qu'aucun `z.any()` ne subsiste dans les propriétés de schéma (seul `.catchall(z.any())` autorisé) | ✅ Done |
| D2 | **Build + test complet** | `yarn test && yarn build && yarn test-dist` — 534 tests, 46 suites, build CJS+ESM+DTS, 7/7 runtime | ✅ Done |
| D3 | **Revue Human-Quality** | Imports `zod/v4` corrigés (36 fichiers), numstr unifié, z.any() résiduels éliminés (Project, Invoice), nommage cohérent | ✅ Done |
| D4 | **Mise à jour README** | Mentionner le typage strict dans les features | ✅ Done |

---

## Workflow d'implémentation par module

Pour chaque nouveau module, suivre ces étapes dans l'ordre :

### Étape 1 : Schéma Zod + Interface
```
src/interfaces/ModuleName.interfaces.ts
```
- Cloner `_template.interfaces.ts`
- Définir le schéma avec `.partial().catchall(z.any())`
- Exporter dans `src/interfaces/index.ts`

### Étape 2 : Méthodes
```
src/methods/modulename.ts
```
- Cloner `_template.ts`
- Utiliser les helpers `commonXxx` pour le CRUD standard
- Ajouter les endpoints spécifiques au module
- Inclure la déclaration `export declare function moduleNameTypes` avec **TSDoc sur chaque méthode**
  > ⚠️ **Les TSDoc (`@param`, `@return`) doivent être placés dans la partie `export declare function ...Types`**, pas dans l'implémentation. C'est cette déclaration qui est exposée dans les fichiers `.d.ts` générés par le build, et donc la seule visible par les consommateurs du module (autocomplétion, hover, etc.).

### Étape 3 : Enregistrement
```
src/DolibarrApi.class.ts
```
- Importer la fonction module
- Ajouter la propriété : `modulename: ReturnType<typeof modulename> = modulename.call(this)`

### Étape 4 : Tests
```
tests/ModuleName.test.ts
```
- Cloner `_template.ts` (renommer en `.test.ts`)
- Un `it()` par méthode publique
- Utiliser `fetchMock`

### Étape 5 : Validation
```bash
yarn test && yarn build && yarn test-dist
```

---

## Résumé des phases

| Phase | Modules | Couverture cumulée |
|---|---|---|
| ~~Actuel~~ | ~~18~~ | ~~41%~~ |
| **Phase 1 ✅** (+6) | **24** | **55%** |
| **Phase 2 ✅** (+6) | **30** | **68%** |
| **Phase 3 ✅** (+12) | **42** | **95%** |
| **Phase 4 ✅** (+2) | **44** | **100%** |
| **Phase 5.1 ✅** | 44 | **100% modules, 100% endpoints** |

---

## Notes

- **Version cible API** : Dolibarr v22.0.4 (mise à jour depuis v17.0.2)
- **Compatibilité descendante** : Les modules existants restent compatibles v17.0.2+
- **Typage strict (Phase 5.2)** : Remplacement progressif de `z.any()` par des types Zod précis. Le `.partial().catchall(z.any())` reste en place pour tolérer les champs non documentés.
- **Source des types** : Classes PHP Dolibarr (`htdocs/*/class/*.class.php`) + SQL schema (`*.sql`)
- **Source des endpoints** : Fichiers `api_*.class.php` dans le [dépôt GitHub Dolibarr](https://github.com/Dolibarr/dolibarr/tree/22.0.4)
