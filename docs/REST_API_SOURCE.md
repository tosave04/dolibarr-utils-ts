# 📋 Dolibarr REST API — Sources PHP par module

> **Source** : [github.com/Dolibarr/dolibarr (tag 22.0.4)](https://github.com/Dolibarr/dolibarr/tree/22.0.4)
> **Objectif** : Documenter pour chaque module API le fichier PHP source et ses dépendances (`require_once`, `dol_include_once`, `include_once`), afin de permettre une vérification des interfaces TypeScript contre les classes PHP réelles.
> **Dernière mise à jour** : Juin 2025

---

## Légende

| Symbole | Signification |
|---------|---------------|
| ✅ | Existe en v22.0.4 |
| ❌ | N'existe PAS en v22.0.4 (ajouté après) |
| 📌 | Classe principale (instanciée dans le constructeur ou les méthodes) |
| 🔗 | Classe secondaire (importée inline dans certaines méthodes) |

---

## 1. Modules Core (`htdocs/api/class/`)

### login

| Info | Valeur |
|------|--------|
| **Fichier API** | `api/class/api_login.class.php` |
| **Classe API** | `Login` (n'étend PAS DolibarrApi) |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `security.lib.php` | `core/lib/security.lib.php` | top-level |
| `user.class.php` | `user/class/user.class.php` | top-level |
| `security2.lib.php` | `core/lib/security2.lib.php` | 🔗 méthode `index()` |

**Classe(s) source pour interface** : `User` (instanciée dans `index()`)

---

### status

| Info | Valeur |
|------|--------|
| **Fichier API** | `api/class/api_status.class.php` |
| **Classe API** | `Status extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `api.class.php` | `api/class/api.class.php` | top-level |
| `functions.lib.php` | `core/lib/functions.lib.php` | top-level |

**Classe(s) source pour interface** : Aucune classe objet (retourne des données système)

---

### documents

| Info | Valeur |
|------|--------|
| **Fichier API** | `api/class/api_documents.class.php` |
| **Classe API** | `Documents extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `files.lib.php` | `core/lib/files.lib.php` | top-level |
| `facture.class.php` | `compta/facture/class/facture.class.php` | 🔗 méthodes `builddoc()`, `post()`, `getDocumentsListByElement()` |
| `fournisseur.facture.class.php` | `fourn/class/fournisseur.facture.class.php` | 🔗 méthodes |
| `commande.class.php` | `commande/class/commande.class.php` | 🔗 méthodes |
| `propal.class.php` | `comm/propal/class/propal.class.php` | 🔗 méthodes |
| `contrat.class.php` | `contrat/class/contrat.class.php` | 🔗 méthodes |
| `expedition.class.php` | `expedition/class/expedition.class.php` | 🔗 méthodes |
| `mo.class.php` | `mrp/class/mo.class.php` | 🔗 méthodes |
| `societe.class.php` | `societe/class/societe.class.php` | 🔗 `getDocumentsListByElement()` |
| `user.class.php` | `user/class/user.class.php` | 🔗 `getDocumentsListByElement()` |
| `adherent.class.php` | `adherents/class/adherent.class.php` | 🔗 méthodes |
| `supplier_proposal.class.php` | `supplier_proposal/class/supplier_proposal.class.php` | 🔗 `getDocumentsListByElement()` |
| `fournisseur.commande.class.php` | `fourn/class/fournisseur.commande.class.php` | 🔗 `getDocumentsListByElement()` |
| `product.class.php` | `product/class/product.class.php` | 🔗 méthodes |
| `actioncomm.class.php` | `comm/action/class/actioncomm.class.php` | 🔗 `getDocumentsListByElement()` |
| `expensereport.class.php` | `expensereport/class/expensereport.class.php` | 🔗 méthodes |
| `knowledgerecord.class.php` | `knowledgemanagement/class/knowledgerecord.class.php` | 🔗 `getDocumentsListByElement()` |
| `categorie.class.php` | `categories/class/categorie.class.php` | 🔗 `getDocumentsListByElement()` |
| `project.class.php` | `projet/class/project.class.php` | 🔗 méthodes |
| `task.class.php` | `projet/class/task.class.php` | 🔗 `post()` |
| `fichinter.class.php` | `fichinter/class/fichinter.class.php` | 🔗 `post()` |
| `contact.class.php` | `contact/class/contact.class.php` | 🔗 `post()` |
| `ecmfiles.class.php` | `ecm/class/ecmfiles.class.php` | 🔗 `getDocumentsListByElement()` |

**Classe(s) source pour interface** : Pas de classe objet propre — retourne des métadonnées fichier

---

### setup

| Info | Valeur |
|------|--------|
| **Fichier API** | `api/class/api_setup.class.php` |
| **Classe API** | `Setup extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `cstate.class.php` | `core/class/cstate.class.php` | top-level |
| `cregion.class.php` | `core/class/cregion.class.php` | top-level |
| `ccountry.class.php` | `core/class/ccountry.class.php` | top-level |
| `establishment.class.php` | `hrm/class/establishment.class.php` | top-level |
| `files.lib.php` | `core/lib/files.lib.php` | 🔗 `getCheckIntegrity()` |
| `geturl.lib.php` | `core/lib/geturl.lib.php` | 🔗 `getCheckIntegrity()` |

**Classe(s) source pour interface** : `Cstate`, `Cregion`, `Ccountry`, `Establishment` (aucune instanciée dans le constructeur — chaque méthode crée sa propre instance)

---

### objectlinks

| Info | Valeur |
|------|--------|
| **Fichier API** | `api/class/api_objectlinks.class.php` |
| **Classe API** | `ObjectLinks extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `objectlink.class.php` | `core/class/objectlink.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `ObjectLink` (instanciée dans le constructeur)

---

## 2. Modules métier

### accountancy

| Info | Valeur |
|------|--------|
| **Fichier API** | `accountancy/class/api_accountancy.class.php` |
| **Classe API** | `Accountancy extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `bookkeeping.class.php` | `accountancy/class/bookkeeping.class.php` | constructeur |
| `accountancyexport.class.php` | `accountancy/class/accountancyexport.class.php` | constructeur |

**Classe(s) source pour interface** : 📌 `BookKeeping`, 📌 `AccountancyExport` (instanciées dans le constructeur)

---

### agendaevents

| Info | Valeur |
|------|--------|
| **Fichier API** | `comm/action/class/api_agendaevents.class.php` |
| **Classe API** | `AgendaEvents extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `actioncomm.class.php` | `comm/action/class/actioncomm.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `ActionComm` (instanciée dans le constructeur)

> **Note** : La classe `ActionComm` elle-même dépend de :
> - `cactioncomm.class.php` (`comm/action/class/`) — types d'actions
> - `commonobject.class.php` (`core/class/`) — classe parente
> - `CMailFile.class.php` (`core/class/`) — envoi emails
> - `actioncommreminder.class.php` (`comm/action/class/`) — rappels
>
> Les propriétés `userassigned` et `socpeopleassigned` de `ActionComm` sont les **participants/attendees** de l'événement.

---

### eventattendees

| Info | Valeur |
|------|--------|
| **Fichier API** | ❌ **Aucun fichier `api_eventattendees.class.php` n'existe** dans Dolibarr (ni v22.0.4, ni v22.0.4, ni develop) |
| **Classe API** | N/A |
| **v22.0.4** | ❌ |

> **Note importante** : Le module `eventattendees` dans le projet TS utilise un endpoint `/eventattendees` qui ne correspond à aucun fichier API standard de Dolibarr. Les données d'attendees sont gérées par la classe `ActionComm` via les propriétés `userassigned` et `socpeopleassigned`, exposées via l'API `agendaevents`. L'interface `EventAttendee` dans le projet doit être vérifiée contre les propriétés de `ActionComm` (stockées dans la table `llx_actioncomm_resources`).

---

### bankaccounts

| Info | Valeur |
|------|--------|
| **Fichier API** | `compta/bank/class/api_bankaccounts.class.php` |
| **Classe API** | `BankAccounts extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `account.class.php` | `compta/bank/class/account.class.php` | top-level + 🔗 `transfer()` |

**Classe(s) source pour interface** : `Account`, `AccountLine` (instanciés dans les méthodes, pas dans le constructeur)

> **Note** : Le fichier `account.class.php` contient DEUX classes : `Account` (compte bancaire) et `AccountLine` (ligne d'écriture bancaire).

---

### boms

| Info | Valeur |
|------|--------|
| **Fichier API** | `bom/class/api_boms.class.php` |
| **Classe API** | `Boms extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `bom.class.php` | `bom/class/bom.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `BOM` (instanciée dans le constructeur)

---

### categories

| Info | Valeur |
|------|--------|
| **Fichier API** | `categories/class/api_categories.class.php` |
| **Classe API** | `Categories extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `categorie.class.php` | `categories/class/categorie.class.php` | top-level |
| `client.class.php` (probable) | `comm/client.class.php` | 🔗 méthodes |
| `actioncomm.class.php` | `comm/action/class/actioncomm.class.php` | 🔗 méthodes |
| Plusieurs API classes | (pour cross-référencement catégories ↔ objets) | 🔗 méthodes |

**Classe(s) source pour interface** : 📌 `Categorie` (instanciée dans le constructeur)

---

### contacts

| Info | Valeur |
|------|--------|
| **Fichier API** | ⚠️ `societe/class/api_contacts.class.php` (dans `societe/`, PAS dans `contact/`) |
| **Classe API** | `Contacts extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `contact.class.php` | `contact/class/contact.class.php` | top-level |
| `categorie.class.php` | `categories/class/categorie.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : 📌 `Contact` (instanciée dans le constructeur)

---

### contracts

| Info | Valeur |
|------|--------|
| **Fichier API** | `contrat/class/api_contracts.class.php` |
| **Classe API** | `Contracts extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `contrat.class.php` | `contrat/class/contrat.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Contrat` (instanciée dans le constructeur)

> **Note** : Le fichier `contrat.class.php` contient aussi la classe `ContratLigne` (lignes de contrat).

---

### donations

| Info | Valeur |
|------|--------|
| **Fichier API** | `don/class/api_donations.class.php` |
| **Classe API** | `Donations extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `don.class.php` | `don/class/don.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Don` (instanciée dans le constructeur)

---

### expensereports

| Info | Valeur |
|------|--------|
| **Fichier API** | `expensereport/class/api_expensereports.class.php` |
| **Classe API** | `ExpenseReports extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `expensereport.class.php` | `expensereport/class/expensereport.class.php` | top-level |
| `paymentexpensereport.class.php` | `expensereport/class/paymentexpensereport.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : 📌 `ExpenseReport` (instanciée dans le constructeur), 🔗 `PaymentExpenseReport`

> **Note** : Le fichier `expensereport.class.php` contient aussi `ExpenseReportLine`.

---

### interventions

| Info | Valeur |
|------|--------|
| **Fichier API** | `fichinter/class/api_interventions.class.php` |
| **Classe API** | `Interventions extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `fichinter.class.php` | `fichinter/class/fichinter.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Fichinter` (instanciée dans le constructeur)

> **Note** : Le fichier contient aussi `FichinterLigne` (lignes d'intervention).

---

### invoices

| Info | Valeur |
|------|--------|
| **Fichier API** | `compta/facture/class/api_invoices.class.php` |
| **Classe API** | `Invoices extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `facture.class.php` | `compta/facture/class/facture.class.php` | top-level |
| `facture-rec.class.php` | `compta/facture/class/facture-rec.class.php` | top-level |
| `commande.class.php` | `commande/class/commande.class.php` | 🔗 méthode `createInvoiceFromOrder()` |
| `contrat.class.php` | `contrat/class/contrat.class.php` | 🔗 méthode `createInvoiceFromContract()` |
| `discount.class.php` | `core/class/discount.class.php` | 🔗 méthode `useDiscount()` / `useCreditNote()` |
| `paiement.class.php` | `compta/paiement/class/paiement.class.php` | 🔗 méthode `addPayment()` |

**Classe(s) source pour interface** : 📌 `Facture` (instanciée dans le constructeur), 📌 `FactureRec` (factures récurrentes)

> **Note** : `facture.class.php` contient aussi `FactureLigne` (lignes de facture).

---

### knowledgemanagement

| Info | Valeur |
|------|--------|
| **Fichier API** | `knowledgemanagement/class/api_knowledgemanagement.class.php` |
| **Classe API** | `KnowledgeManagement extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `knowledgerecord.class.php` | `knowledgemanagement/class/knowledgerecord.class.php` | via `dol_include_once` |
| `categorie.class.php` | `categories/class/categorie.class.php` | via `dol_include_once` |

**Classe(s) source pour interface** : 📌 `KnowledgeRecord` (instanciée dans le constructeur)

---

### members

| Info | Valeur |
|------|--------|
| **Fichier API** | `adherents/class/api_members.class.php` |
| **Classe API** | `Members extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `adherent.class.php` | `adherents/class/adherent.class.php` | top-level |
| `subscription.class.php` | `adherents/class/subscription.class.php` | top-level |
| `societe.class.php` | `societe/class/societe.class.php` | 🔗 méthodes |
| `categorie.class.php` | `categories/class/categorie.class.php` | 🔗 méthodes |
| `adherent_type.class.php` | `adherents/class/adherent_type.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : `Adherent` (instanciée dans les méthodes, pas dans le constructeur), `Subscription`, `AdherentType`

> **Note** : Le module `members` couvre aussi les méthodes de type `memberstypes` (listTypes, getType, createType, updateType, deleteType).

---

### memberstypes

| Info | Valeur |
|------|--------|
| **Fichier API** | `adherents/class/api_memberstypes.class.php` |
| **Classe API** | `MembersTypes extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `adherent_type.class.php` | `adherents/class/adherent_type.class.php` | top-level |

**Classe(s) source pour interface** : `AdherentType` (instanciée dans chaque méthode, pas dans le constructeur)

---

### mos

| Info | Valeur |
|------|--------|
| **Fichier API** | `mrp/class/api_mos.class.php` |
| **Classe API** | `Mos extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `mo.class.php` | `mrp/class/mo.class.php` | top-level |
| `product.class.php` | `product/class/product.class.php` | 🔗 méthodes (inline) |
| `mouvementstock.class.php` | `product/stock/class/mouvementstock.class.php` | 🔗 méthodes (inline) |

**Classe(s) source pour interface** : 📌 `Mo` (instanciée dans le constructeur)

---

### multicurrencies

| Info | Valeur |
|------|--------|
| **Fichier API** | `multicurrency/class/api_multicurrencies.class.php` |
| **Classe API** | `MultiCurrencies extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `multicurrency.class.php` | `multicurrency/class/multicurrency.class.php` | via `multicurrency.lib.php` (le `require_once` direct est commenté !) |

**Classe(s) source pour interface** : 📌 `MultiCurrency` (instanciée dans le constructeur)

> **Note** : Le `require_once multicurrency.class.php` est commenté dans le fichier API. La classe est chargée indirectement via `multicurrency.lib.php`.

---

### orders

| Info | Valeur |
|------|--------|
| **Fichier API** | `commande/class/api_orders.class.php` |
| **Classe API** | `Orders extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `commande.class.php` | `commande/class/commande.class.php` | top-level |
| `propal.class.php` | `comm/propal/class/propal.class.php` | 🔗 méthode `createOrderFromProposal()` |
| `expedition.class.php` | `expedition/class/expedition.class.php` | 🔗 méthode `createShipment()` |

**Classe(s) source pour interface** : 📌 `Commande` (instanciée dans le constructeur)

> **Note** : `commande.class.php` contient aussi `CommandeLigne` (lignes de commande).

---

### partnerships

| Info | Valeur |
|------|--------|
| **Fichier API** | `partnership/class/api_partnerships.class.php` |
| **Classe API** | `Partnerships extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `partnership.class.php` | `partnership/class/partnership.class.php` | via `dol_include_once` |

**Classe(s) source pour interface** : 📌 `Partnership` (instanciée dans le constructeur)

---

### products

| Info | Valeur |
|------|--------|
| **Fichier API** | `product/class/api_products.class.php` |
| **Classe API** | `Products extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `product.class.php` | `product/class/product.class.php` | top-level |
| `fournisseur.product.class.php` | `fourn/class/fournisseur.product.class.php` | top-level |
| `categorie.class.php` | `categories/class/categorie.class.php` | top-level |
| `ProductAttribute` | `variants/class/ProductAttribute.class.php` | 🔗 méthodes variants |
| `ProductAttributeValue` | `variants/class/ProductAttributeValue.class.php` | 🔗 méthodes variants |
| `ProductCombination` | `variants/class/ProductCombination.class.php` | 🔗 méthodes variants |
| `productcustomerprice.class.php` | `product/class/productcustomerprice.class.php` | 🔗 méthode inline |

**Classe(s) source pour interface** : 📌 `Product` (instanciée dans le constructeur)

---

### projects

| Info | Valeur |
|------|--------|
| **Fichier API** | `projet/class/api_projects.class.php` |
| **Classe API** | `Projects extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `project.class.php` | `projet/class/project.class.php` | top-level |
| `task.class.php` | `projet/class/task.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Project` (instanciée dans le constructeur), 🔗 `Task`

---

### proposals

| Info | Valeur |
|------|--------|
| **Fichier API** | `comm/propal/class/api_proposals.class.php` |
| **Classe API** | `Proposals extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `propal.class.php` | `comm/propal/class/propal.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Propal` (instanciée dans le constructeur)

> **Note** : `propal.class.php` contient aussi `PropaleLigne` (lignes de devis).

---

### receptions

| Info | Valeur |
|------|--------|
| **Fichier API** | `reception/class/api_receptions.class.php` |
| **Classe API** | `Receptions extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `reception.class.php` | `reception/class/reception.class.php` | top-level |
| `receptionlinebatch.class.php` | `reception/class/receptionlinebatch.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Reception` (instanciée dans le constructeur)

---

### recruitments

| Info | Valeur |
|------|--------|
| **Fichier API** | `recruitment/class/api_recruitments.class.php` |
| **Classe API** | `Recruitments extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `recruitmentjobposition.class.php` | `recruitment/class/recruitmentjobposition.class.php` | via `dol_include_once` |
| `recruitmentcandidature.class.php` | `recruitment/class/recruitmentcandidature.class.php` | via `dol_include_once` |

**Classe(s) source pour interface** : 📌 `RecruitmentJobPosition`, 📌 `RecruitmentCandidature` (instanciées dans le constructeur)

---

### salaries

| Info | Valeur |
|------|--------|
| **Fichier API** | `salaries/class/api_salaries.class.php` |
| **Classe API** | `Salaries extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `salary.class.php` | `salaries/class/salary.class.php` | top-level |
| `paymentsalary.class.php` | `salaries/class/paymentsalary.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : `Salary` (instanciée dans les méthodes, pas dans le constructeur), 🔗 `PaymentSalary`

---

### shipments

| Info | Valeur |
|------|--------|
| **Fichier API** | `expedition/class/api_shipments.class.php` |
| **Classe API** | `Shipments extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `expedition.class.php` | `expedition/class/expedition.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Expedition` (instanciée dans le constructeur)

> **Note** : `expedition.class.php` contient aussi `ExpeditionLigne` (lignes d'expédition).

---

### stockmovements

| Info | Valeur |
|------|--------|
| **Fichier API** | `product/stock/class/api_stockmovements.class.php` |
| **Classe API** | `StockMovements extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `mouvementstock.class.php` | `product/stock/class/mouvementstock.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `MouvementStock` (instanciée dans le constructeur)

---

### subscriptions

| Info | Valeur |
|------|--------|
| **Fichier API** | `adherents/class/api_subscriptions.class.php` |
| **Classe API** | `Subscriptions extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `subscription.class.php` | `adherents/class/subscription.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Subscription` (instanciée dans le constructeur)

---

### supplierinvoices

| Info | Valeur |
|------|--------|
| **Fichier API** | `fourn/class/api_supplier_invoices.class.php` |
| **Classe API** | `SupplierInvoices extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `fournisseur.facture.class.php` | `fourn/class/fournisseur.facture.class.php` | top-level |
| `paiementfourn.class.php` | `fourn/class/paiementfourn.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : 📌 `FactureFournisseur` (instanciée dans le constructeur)

> **Note** : `fournisseur.facture.class.php` contient aussi `SupplierInvoiceLine`.

---

### supplierorders

| Info | Valeur |
|------|--------|
| **Fichier API** | `fourn/class/api_supplier_orders.class.php` |
| **Classe API** | `SupplierOrders extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `fournisseur.commande.class.php` | `fourn/class/fournisseur.commande.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `CommandeFournisseur` (instanciée dans le constructeur)

> **Note** : `fournisseur.commande.class.php` contient aussi `CommandeFournisseurLigne`.

---

### supplierproposals

| Info | Valeur |
|------|--------|
| **Fichier API** | `supplier_proposal/class/api_supplier_proposals.class.php` |
| **Classe API** | `SupplierProposals extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `supplier_proposal.class.php` | `supplier_proposal/class/supplier_proposal.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `SupplierProposal` (instanciée dans le constructeur)

> **Note** : Contient aussi `SupplierProposalLine`.

---

### tasks

| Info | Valeur |
|------|--------|
| **Fichier API** | `projet/class/api_tasks.class.php` |
| **Classe API** | `Tasks extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `task.class.php` | `projet/class/task.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Task` (instanciée dans le constructeur)

---

### thirdparties

| Info | Valeur |
|------|--------|
| **Fichier API** | `societe/class/api_thirdparties.class.php` |
| **Classe API** | `Thirdparties extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `societe.class.php` | `societe/class/societe.class.php` | top-level |
| `societeaccount.class.php` | `societe/class/societeaccount.class.php` | top-level |
| `categorie.class.php` | `categories/class/categorie.class.php` | top-level |
| `companybankaccount.class.php` | `societe/class/companybankaccount.class.php` | top-level |
| `notify.class.php` | `core/class/notify.class.php` | top-level |
| `facture.class.php` | `compta/facture/class/facture.class.php` | 🔗 inline |
| `bonprelevement.class.php` | `compta/prelevement/class/bonprelevement.class.php` | 🔗 inline |

**Classe(s) source pour interface** : 📌 `Societe` (instanciée dans le constructeur), 🔗 `SocieteAccount`, 🔗 `CompanyBankAccount`

---

### tickets

| Info | Valeur |
|------|--------|
| **Fichier API** | `ticket/class/api_tickets.class.php` |
| **Classe API** | `Tickets extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `ticket.class.php` | `ticket/class/ticket.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Ticket` (instanciée dans le constructeur)

---

### users

| Info | Valeur |
|------|--------|
| **Fichier API** | `user/class/api_users.class.php` |
| **Classe API** | `Users extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `user.class.php` | `user/class/user.class.php` | top-level |
| `usergroup.class.php` | `user/class/usergroup.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `User` (instanciée dans le constructeur), 🔗 `UserGroup`

---

### warehouses

| Info | Valeur |
|------|--------|
| **Fichier API** | `product/stock/class/api_warehouses.class.php` |
| **Classe API** | `Warehouses extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `entrepot.class.php` | `product/stock/class/entrepot.class.php` | top-level |
| `product.class.php` | `product/class/product.class.php` | 🔗 méthodes |

**Classe(s) source pour interface** : 📌 `Entrepot` (instanciée dans le constructeur)

---

### workstations

| Info | Valeur |
|------|--------|
| **Fichier API** | `workstation/class/api_workstations.class.php` |
| **Classe API** | `Workstations extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `workstation.class.php` | `workstation/class/workstation.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Workstation` (instanciée dans le constructeur)

---

## 3. Modules externes / post-v22.0.4

### webhook

| Info | Valeur |
|------|--------|
| **Fichier API** | `webhook/class/api_webhook.class.php` |
| **Classe API** | `Webhook extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `target.class.php` | `webhook/class/target.class.php` | constructeur |

**Classe(s) source pour interface** : 📌 `Target` (instanciée dans le constructeur)

> **Note** : Le fichier `target.class.php` existe en v22.0.4 mais l'API REST n'a pas été ajoutée avant une version ultérieure.

---

### zapier

| Info | Valeur |
|------|--------|
| **Fichier API** | `zapier/class/api_zapier.class.php` |
| **Classe API** | `Zapier extends DolibarrApi` |
| **v22.0.4** | ✅ |

| Dépendance | Chemin | Type |
|-----------|--------|------|
| `hook.class.php` | `zapier/class/hook.class.php` | top-level |

**Classe(s) source pour interface** : 📌 `Hook` (instanciée dans le constructeur)

---

## 4. Résumé : Correspondance Interface TS → Classe PHP source

| Interface TS | Classe PHP principale | Fichier PHP source |
|---|---|---|
| `AgendaEvent` | `ActionComm` | `comm/action/class/actioncomm.class.php` |
| `BankAccount` | `Account` | `compta/bank/class/account.class.php` |
| `BankAccountLine` | `AccountLine` | `compta/bank/class/account.class.php` |
| `Bom` | `BOM` | `bom/class/bom.class.php` |
| `Category` | `Categorie` | `categories/class/categorie.class.php` |
| `Company` / `Thirdparty` | `Societe` | `societe/class/societe.class.php` |
| `Contact` | `Contact` | `contact/class/contact.class.php` |
| `Contract` | `Contrat` | `contrat/class/contrat.class.php` |
| `Document` | N/A (métadonnées) | `api/class/api_documents.class.php` |
| `Donation` | `Don` | `don/class/don.class.php` |
| `EventAttendee` | `ActionComm` (propriétés `userassigned`/`socpeopleassigned`) | `comm/action/class/actioncomm.class.php` |
| `ExpenseReport` | `ExpenseReport` | `expensereport/class/expensereport.class.php` |
| `Group` | `UserGroup` | `user/class/usergroup.class.php` |
| `Intervention` | `Fichinter` | `fichinter/class/fichinter.class.php` |
| `Invoice` | `Facture` | `compta/facture/class/facture.class.php` |
| `KnowledgeRecord` | `KnowledgeRecord` | `knowledgemanagement/class/knowledgerecord.class.php` |
| `Line` | Varie : `CommandeLigne`, `FactureLigne`, `PropaleLigne`, etc. | Dépend du module parent |
| `Member` | `Adherent` | `adherents/class/adherent.class.php` |
| `Mo` | `Mo` | `mrp/class/mo.class.php` |
| `MultiCurrency` | `MultiCurrency` | `multicurrency/class/multicurrency.class.php` |
| `ObjectLink` | `ObjectLink` | `core/class/objectlink.class.php` |
| `Order` | `Commande` | `commande/class/commande.class.php` |
| `Partnership` | `Partnership` | `partnership/class/partnership.class.php` |
| `Product` | `Product` | `product/class/product.class.php` |
| `Project` | `Project` | `projet/class/project.class.php` |
| `Proposal` | `Propal` | `comm/propal/class/propal.class.php` |
| `Reception` | `Reception` | `reception/class/reception.class.php` |
| `RecruitmentCandidature` | `RecruitmentCandidature` | `recruitment/class/recruitmentcandidature.class.php` |
| `RecruitmentJobPosition` | `RecruitmentJobPosition` | `recruitment/class/recruitmentjobposition.class.php` |
| `Salary` | `Salary` | `salaries/class/salary.class.php` |
| `Shipment` | `Expedition` | `expedition/class/expedition.class.php` |
| `StockMovement` | `MouvementStock` | `product/stock/class/mouvementstock.class.php` |
| `Subscription` | `Subscription` | `adherents/class/subscription.class.php` |
| `SupplierInvoice` | `FactureFournisseur` | `fourn/class/fournisseur.facture.class.php` |
| `SupplierOrder` | `CommandeFournisseur` | `fourn/class/fournisseur.commande.class.php` |
| `SupplierProposal` | `SupplierProposal` | `supplier_proposal/class/supplier_proposal.class.php` |
| `Task` | `Task` | `projet/class/task.class.php` |
| `Ticket` | `Ticket` | `ticket/class/ticket.class.php` |
| `User` | `User` | `user/class/user.class.php` |
| `Warehouse` | `Entrepot` | `product/stock/class/entrepot.class.php` |
| `Workstation` | `Workstation` | `workstation/class/workstation.class.php` |
| `ZapierHook` | `Hook` | `zapier/class/hook.class.php` |
| `WebhookTarget` | `Target` | `webhook/class/target.class.php` |

---

## 5. URLs de référence pour vérification

Base URL pour les fichiers source PHP v22.0.4 :
```
https://raw.githubusercontent.com/Dolibarr/dolibarr/22.0.4/htdocs/{chemin}
```

Exemple pour lire la classe `Societe` :
```
https://raw.githubusercontent.com/Dolibarr/dolibarr/22.0.4/htdocs/societe/class/societe.class.php
```

> **Rappel** : La classe parente commune `CommonObject` est dans `core/class/commonobject.class.php`. Beaucoup de propriétés héritées (comme `id`, `ref`, `entity`, `note_public`, `note_private`, `date_creation`, `date_modification`, `array_options`, `linkedObjectsIds`, etc.) sont définies dans cette classe parente et non dans les classes enfants.
