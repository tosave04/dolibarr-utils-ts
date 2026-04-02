# 📋 Suivi — Correction des interfaces TypeScript

> **Objectif** : Vérifier/corriger toutes les interfaces TS en se basant sur le code PHP source (`CommonObject`, `_cleanObjectDatas`, et chaque classe module).
> **Source PHP** : Dolibarr v22.0.4 (`commonobject.class.php`, `api.class.php`)
> **Règle absolue** : Aucun `z.any()` dans les schémas — uniquement les vrais types PHP. Aucune hallucination.

---

## 🏗️ Architecture

### CommonObject (base)

Fichier : `src/interfaces/CommonObject.interfaces.ts`

**Propriétés incluses** : Toutes les propriétés `public` de `CommonObject.class.php` qui sont **NON supprimées** par `_cleanObjectDatas()` dans `api.class.php`.

**Propriétés exclues** (supprimées par `_cleanObjectDatas`) :
- `linked_objects`, `linkedObjectsFullLoaded` (private)
- `validateFieldsErrors` (private)
- `model_pdf`, `fk_bank`, `fk_projet`, `origin`, `project`, `projet`
- `contact`, `thirdparty`, `author`
- `state_code`, `country` (name), `state` (name), `region`, `region_code`
- `element`, `fk_element`, `table_element`, `table_element_line`, `picto`
- `error`, `errors`, `errorhidden`, `fields`, `oldcopy`, `oldref`, `newref`
- `ref_previous`, `ref_next`
- `nb`, `nbphoto`, `output`, `tpl`, `context`
- `actionmsg`, `actionmsg2`, `comments` (sauf expensereport_det et ticket)
- `stats_*`, `labelStatus`, `labelStatusShort`
- `sendtoid`, `alreadypaid`, `openid`, `fk_bank`, `showphoto_on_popup`

---

## ✅ Progression par module

| # | Interface | Statut | Notes |
|---|-----------|--------|-------|
| 0 | **CommonObject** (NEW) | ✅ | Créé — 47 propriétés, `numstr` exporté |
| 0b | **ContactsIds** | ✅ | Ajouté `gender` champ manquant. JSDoc détaillé ajouté sur tous les champs |
| 0c | **LinkedObjectsIds** | ✅ | Vérifié — structure correcte. JSDoc détaillé + header doc ajoutés |
| 1 | AgendaEvent | ✅ | Réécrit — extends CommonObject.omit(18 fields) + ~40 champs ActionComm. Fix: socpeopleassigned z.array→z.record, suppression 15+ champs fantômes (actiontypecode, module, fk_multicurrency, etc.), ajout AssignedEntrySchema |
| 2 | BankAccount | ✅ | Réécrit — extends CommonObject (aucun champ omis, API override minimal). Suppression: lines, region_id, fk_bank, origin, user, barcode_type*, mode_reglement_id, status array bug. Ajout: address, owner_name/zip/town/country_id/country_code, balance |
| 3 | BankAccountLine | ✅ | Réécrit — extends CommonObject + AccountLine-specific fields. Suppression: 30+ champs fantômes (region_id, fk_bank, barcode_type*, mode_reglement_id, etc.), standalone numstr. Ajout: label, bank_chq |
| 4 | Bom | ✅ | Réécrit — BomLineSchema standalone (16 champs) + BomSchema extends CommonObject.omit(20 fields) + 12 champs. Fix: suppression multicurrency_total_localtax1/2. JSDoc détaillé + `.nullable()` sur champs principaux |
| 5 | Category | ✅ | Réécrit — extends CommonObject.omit(16 fields) + 9 champs catégorie. childs z.array, multilangs z.record. JSDoc détaillé + `.nullable()` + @see links |
| 6 | Contact | ✅ | Réécrit — extends CommonObject.omit(5 fields: totals) + 37 champs Contact. Fix: suppression ~25 champs fantômes. JSDoc détaillé + `.nullable()` sur tous les champs |
| 7 | Contract | ✅ | Réécrit — extends CommonObject.omit(civility_id) + 19 champs Contract. Fix: suppression ~20 champs fantômes, `extraparams: z.any()` → `z.string().nullable()`. JSDoc détaillé + `.nullable()` sur tous les champs |
| 8 | Donation | ✅ | Réécrit — extends CommonObject (aucun omit, removals API hors CommonObject: note/address/barcode_type*). Suppression: ~30 champs fantômes (dateh/datef/fk_soc/fk_projet/region_id/model_pdf/validateFieldsErrors/linked_objects/etc.). Ajout: fk_typepayment, modepaymentid, mode_reglement, num_payment. JSDoc détaillé + `.nullable()` |
| 9 | ExpenseReport | ✅ | Réécrit — ExpenseReportLineSchema standalone (30+ champs) + ExpenseReportSchema extends CommonObject.omit(11 fields: status/statut/name/lastname/firstname/civility_id/contact_id/country_id/country_code/state_id/totalpaid) + ~30 champs. Fix: suppression ~30 champs fantômes (fk_statut/fk_c_paiement/mode_reglement_id/cond_reglement_id/region_id/barcode_type*/model_pdf/validateFieldsErrors/linked_objects/etc.), LineSchema→ExpenseReportLineSchema. Ajout: date_modif, date_approbation, datevalid, fk_user, user_approve_id, user_*_infos, modepaymentid, integration_compta, rule_warning_message. JSDoc détaillé + `.nullable()` |
| 10 | Intervention | ✅ | Réécrit — InterventionLineSchema standalone (12 champs: id/fk_fichinter/desc/date/datei/duration/rang/tva_tx/subprice/product_type/qty) + InterventionSchema extends CommonObject.omit(19 fields: name/lastname/firstname/civility_id/contact_id/country_id/country_code/state_id/total_ht/total_tva/total_localtax1/total_localtax2/total_ttc/multicurrency_code/multicurrency_tx/multicurrency_total_ht/multicurrency_total_tva/multicurrency_total_ttc/totalpaid) + 15 champs spécifiques. Fix: suppression ~30 champs fantômes (fk_soc/fk_projet/duree/date_creation/date_end/date_validation/mode_reglement_id/cond_reglement_id/deposit_percent/fk_bank/module_source/pos_source/region_id/barcode_type*/model_pdf/validateFieldsErrors/linked_objects/linkedObjectsIds/linkedObjectsFullLoaded). Ajout: dateo/datet/datem/signed_status/date_delivery/user_author_id. JSDoc détaillé + `.nullable()` |
| 11 | Invoice | ✅ | Réécrit — extends CommonObject.omit(canvas) + ~45 champs Invoice. InvoiceSchema utilise LineSchema (lines) + ContactsIdsSchema (contacts_ids). Fix: suppression ~30 champs fantômes (user/origin/fk_user_modif/fk_bank/line/linked_objects/linkedObjectsIds/sumpayed*/sumdeposit*/sumcreditnote*/resteapayer/date_livraison/date_cloture/remise_absolue/region_id/demand_reason_id/transport_mode_id/shipping_method_id/model_pdf). Ajout: subtype/date_closing/cond_reglement_label/mode_reglement_label/online_payment_url/availability_id/source. `_cleanObjectDatas` override minimal: supprime note/address/barcode_type*/canvas (seul canvas dans CommonObject). fac_rec corrigé z.record→z.number (int ID PHP). JSDoc détaillé + `.nullable()` |
| 12 | KnowledgeRecord | ✅ | Réécrit — extends CommonObject.omit(canvas) + 5 champs spécifiques (question/answer/lang/fk_c_ticket_category/fk_user_valid). `_cleanObjectDatas` override minimal: supprime rowid (pas dans CommonObject) + canvas. Grand bloc commenté dans l'API class = inactif, tous les champs CommonObject restent. Suppression: local numstr, champs dupliqués de CommonObject (id/entity/ref/ref_ext/import_key/status/fk_user_creat/fk_user_modif/date_creation/date_modification/date_validation/note_public/note_private/array_options). JSDoc détaillé + `.nullable()` |
| 13 | Line | ✅ | Réécrit — extends CommonObjectSchema (sans omit, CommonObjectLine extends CommonObject). Ajout champs CommonObjectLine-spécifiques: rowid/fk_propal/fk_parent_line/fk_product/fk_product_type/fk_remise_except/fk_fournprice/fk_unit/fk_multicurrency/desc/description/label/libelle/product_type/product_ref/product_label/product_desc/product_barcode/product_tobatch/product/qty/subprice/price/remise/remise_percent/pa_ht/marge_tx/marque_tx/tva_tx/vat_src_code/localtax1_tx/localtax2_tx/localtax1_type/localtax2_type/multicurrency_subprice/rang/special_code/info_bits/duree/date_start/date_end/date_debut_prevue/date_debut_reel/date_fin_prevue/date_fin_reel/weight+units/width+units/height+units/length+units/surface+units/volume+units/multilangs. Suppression: ~20 champs fantômes (fk_bank/region_id/barcode_type*/demand_reason_id/transport_mode_id/linked_objects/linkedObjectsIds/linkedObjectsFullLoaded/validateFieldsErrors/lines/date_cloture/contacts_ids), champs dupliqués CommonObject (entity/canvas/origin/origin_id/statut/status/state_id/last_main_doc/import_key/specimen/array_options/array_languages/total_*/multicurrency_total_*/dates/user_*), local numstr. JSDoc + `.nullable()` |
| 14 | Member | ✅ | Réécrit — extends CommonObject.omit(5 fields: total_ht/total_tva/total_localtax1/total_localtax2/total_ttc) + ~30 champs Adherent. Fix: suppression ~20 champs fantômes (state_id_/state_code/state/region_id/fk_projet/origin/model_pdf/date_cloture/user/pass_temp/fax/validateFieldsErrors/contacts_ids/linkedObjectsIds/linkedObjectsFullLoaded), local numstr → import CommonObject. MemberTypeSchema: standalone maintenu, suppression note_public/note_private (removed by API), JSDoc détaillé + `.nullable()` sur tous les champs |
| 15 | Mo | ✅ | Réécrit — extends CommonObject.omit(15 fields: canvas/name/lastname/firstname/civility_id/statut/state_id/country_id/country_code/total_ht/total_tva/total_localtax1/total_localtax2/total_ttc/fk_account) + 14 champs Mo-spécifiques (mrptype/label/qty/fk_bom/fk_product/fk_warehouse/fk_soc/socid/date_start_planned/date_end_planned/date_valid/fk_user_valid/fk_parent_line/lines). Suppression: local numstr → import CommonObject, model_pdf (supprimé par parent _cleanObjectDatas), description (pas dans $fields Mo). `_cleanObjectDatas` override massif: supprime rowid + 30+ champs (canvas/person fields/state/region/country/barcode_type*/totals/fk_account/comments/note/payment/incoterms). JSDoc détaillé + `.nullable()` |
| 16 | MultiCurrency | ✅ | Réécrit — standalone (pas d'extension CommonObject : `_cleanObjectDatas` supprime TOUT sauf id/code/name/rate). MultiCurrencyRateSchema déplacé avant MultiCurrencySchema (dépendance). `rate` re-typé de `numstr` → `MultiCurrencyRateSchema.nullable()` (sous-objet CurrencyRate nettoyé à {id, rate, date_sync}). Suppression: local numstr → import CommonObject. `_cleanObjectDatasRate` garde seulement id/rate/date_sync. JSDoc détaillé + `.nullable()` |
| 17 | ObjectLink | ✅ | Réécrit — standalone (pas d'extension CommonObject : `_cleanObjectDatas` supprime TOUT sauf id + 5 champs ObjectLink). Suppression: local numstr (inutilisé), date_creation (fantôme — supprimé par override). 6 champs finaux : id/fk_source/sourcetype/fk_target/targettype/relationtype. JSDoc détaillé + `.nullable()` |
| 18 | Order | ✅ | Réécrit — extends CommonObject (aucun omit, `_cleanObjectDatas` ne supprime que note/address/barcode_type* hors CommonObject). Suppression: local numstr → import CommonObject, ~30 champs fantômes/dupliqués (fk_projet/fk_account/origin/origin_id/user_*/status/statut/date_creation/date_validation/date_modification/total_*/multicurrency_*/note_*/canvas/country_*/state_id/region_id/barcode_type*/transport_mode_id/fk_bank/name/lastname/firstname/civility_id/specimen/array_options/array_languages/info_bits/rang/special_code/validateFieldsErrors/date_livraison). Ajout: signed_status/cond_reglement/mode_reglement/fk_user_valid/fk_user_cloture/fk_delivery_address/model_pdf. lines/extraparams→`.nullable()`. contacts_ids/linked_objects/linkedObjectsIds/linkedObjectsFullLoaded→`.nullable()`. JSDoc détaillé + `.nullable()` |
| 19 | Partnership | ✅ | Réécrit — extends CommonObject.omit(canvas) + 12 champs spécifiques. `_cleanObjectDatas` override: supprime rowid + canvas (bloc commenté = inactif). Suppression: local numstr → import CommonObject, ~10 champs dupliqués CommonObject (id/entity/ref/ref_ext/import_key/status/note_public/note_private/date_creation/date_modification/fk_user_creat/fk_user_modif/array_options). Ajout: type_code/type_label/url_to_check/count_last_url_check_error/last_check_backlink/ip. JSDoc détaillé + `.nullable()` |
| 20 | Product | ✅ | Réécrit — extends CommonObject.omit(9 fields) + ~80 champs produit. Fix: barcode_type_coder→barcode_type_code, multiprices record, suppression linked_objects/region_id |
| 21 | Project | ✅ | `CommonObjectSchema.omit({12}).extend({35})` — fk_account, name, lastname, firstname, civility_id, country_id, country_code, total_ht/tva/localtax1/localtax2/ttc omitted |
| 22 | Proposal | ✅ | Réécrit — extends CommonObject (aucun omit, `_cleanObjectDatas` supprime note/address/barcode_type* hors CommonObject) + ~40 champs spécifiques. ProposalLineSchema standalone. Fix: suppression champs fantômes/dupliqués, ajout signed_status/cond_reglement/mode_reglement/model_pdf/linked_objects/contacts_ids |
| 23 | Reception | ✅ | Réécrit — extends CommonObject (aucun omit) + ~25 champs spécifiques: socid/ref_supplier/entrepot_id/tracking_number/tracking_url/billed/shipping_method_id/date/date_reception/date_delivery/date_valid/user_author_id/weight*/width*/height*/depth*/trueSize/size_units/fk_incoterms/location_incoterms/label_incoterms/lines/linkedObjectsIds. Suppression: fk_soc/label/description/fk_shipping_method/model_pdf/fk_user_valid |
| 24 | Recruitment | ✅ | Réécrit — JobPositionSchema + CandidatureSchema, les deux extends CommonObject. JobPosition: qty(→qty_planned)/label/description/date_planned/remuneration_suggested/fk_soc/fk_establishment/fk_user_recruiter/email_recruiter/fk_user_supervisor. Suppression fk_contrat_type(fantôme). Candidature: fk_recruitmentjobposition/description/email/phone/date_birth/email_msgid/email_date/remuneration_requested/remuneration_proposed/fk_user/ip. Suppression fk_soc(fantôme) |
| 25 | Salary | ✅ | Réécrit — SalarySchema extends CommonObject + 18 champs spécifiques: label/fk_user/salary/amount/datep/datev/datesp/dateep/datec/tms/fk_typepayment/type_payment/type_payment_code/num_payment/paye/fk_user_author/accountid/resteapayer. PaymentSalarySchema extends CommonObject + 18 champs: fk_salary/chid/datec/datepaye/datep/datev/tms/amount/amounts/total/fk_typepayment/num_paiement/num_payment/fk_user_author/type_code/type_label/bank_account/bank_line. Suppression: fk_type_payment(nom erroné)→fk_typepayment, paiementtype(fantôme), fk_bank(supprimé par parent), local numstr |
| 26 | Shipment | ✅ | Réécrit — extends CommonObject.omit(canvas) + ~25 champs Expedition. Fix: suppression ~30 champs fantômes (brouillon/region_id/meths/listmeths/mode_reglement_id/cond_reglement_id/demand_reason_id/transport_mode_id/model_pdf/user/origin/fk_bank/contacts_ids/linked_objects/date_cloture/multicurrency_subprice/duplicated CommonObject fields). Ajout: signed_status/fk_user_author/user_author_id. Fix: shipping_method z.number()→z.string(), size_units→numstr, lines→`.nullable()`. lines: z.array(ShipmentLineSchema) |
| 27 | ShipmentLine | ✅ | Réécrit — standalone (NOT extending CommonObject, sub-objects have heavy cleanup). Suppression ~40 champs fantômes (entity/ref_ext/import_key/all status/geographic/payment/user/document fields/product object/duree/multilangs/date_debut/fin_*/date_creation/validation/modification/cloture/fk_origin_line/product_desc/fk_bank/fk_account/demand_reason_id/transport_mode_id/canvas/origin/last_main_doc/lines/linked_objects/linkedObjectsIds/contacts_ids/array_languages/specimen). Ajout: fk_element/origin_id/fk_elementdet/element_type/stockable_product/fk_fournprice/fk_remise_except/date_start/date_end/multicurrency fields/extraparams. details_entrepot→generic record array |
| 28 | StockMovement | ✅ | Réécrit — extends CommonObject.omit(18 fields: canvas/name/lastname/firstname/civility_id/civility_code/total_ht/total_tva/total_localtax1/total_localtax2/total_ttc/note_public/note_private/fk_account/country_id/country_code/contact_id/fk_project) + 15 champs MouvementStock. Suppression: state_id/region_id/demand_reason_id/transport_mode_id/last_main_doc/fk_bank/origin/origin_type/date_cloture/all user_*/specimen/contacts_ids/linked_objects/linkedObjectsIds. Ajout: product_id/warehouse_id/qty/type/price/label/inventorycode/batch/eatby/sellby/tms/datem/fk_user_author/fk_origin(deprecated)/origintype(deprecated) |
| 29 | Subscription | ✅ | Réécrit — extends CommonObject (aucun omit, pas d'override _cleanObjectDatas dans api_subscriptions). Suppression champs fantômes: fk_bank/note/validateFieldsErrors (supprimés par parent), tms/date_creation/date_modification (dans CommonObject), fk_user_author/fk_user_modif (dans CommonObject: fk_user_creat/fk_user_modif). Ajout: datem. Champs spécifiques: fk_adherent/dateh/datef/amount/fk_type/datec |
| 30 | SupplierInvoice | ✅ | Réécrit — extends CommonObject (aucun omit, API supprime rowid+barcode_type* hors CommonObject) + ~35 champs FactureFournisseur. Suppression ~30 champs fantômes (brouillon/user/origin/fk_bank/model_pdf/region_id/demand_reason_id/shipping_method_id/line/date_livraison/sumpayed*/sumdeposit*/sumcreditnote*/remaintopay/remise_absolue/remise_percent/ref_fourn/linked_objects/resteapayer/date_approve/module_source/pos_source/delivery_date/date_lim_reglement/datem/fk_user_author + dupliqués CommonObject). Ajout: subtype/vat_reverse_charge/fk_fac_rec_source/author(deprecated)/cond_reglement/cond_reglement_label/cond_reglement_doc/mode_reglement_code/mode_reglement(deprecated)/date_echeance/date_pointoftax/transport_mode_id/fk_incoterms/location_incoterms/label_incoterms/extraparams. lines→LineSchema.nullable(), contacts_ids→ContactsIdsSchema.nullable(), linkedObjectsIds→LinkedObjectsIdsSchema.nullable() |
| 31 | SupplierOrder | ✅ | Réécrit — extends CommonObject (aucun omit, API supprime rowid+barcode_type* hors CommonObject) + ~28 champs CommandeFournisseur. Champs spécifiques: socid/ref_supplier/date_commande/date_valid/date_approve/date_approve2/date_livraison/cond_reglement/mode_reglement/cond_reglement_code/mode_reglement_code/fk_incoterms/location_incoterms/label_incoterms/multicurrency_code/multicurrency_tx/source/billed/extraparams/lines/linkedObjectsIds. lines→LineSchema, linkedObjectsIds→LinkedObjectsIdsSchema. JSDoc détaillé |
| 32 | SupplierProposal | ✅ | Réécrit — extends CommonObject.omit(4 fields: name/lastname/firstname/civility_id) + ~18 champs SupplierProposal. Champs spécifiques: socid/ref_fourn/ref_supplier/date_valid/date_cloture/cond_reglement/mode_reglement/shipping_method_id/multicurrency_code/multicurrency_tx/lines/linkedObjectsIds. lines→LineSchema, linkedObjectsIds→LinkedObjectsIdsSchema. JSDoc détaillé |
| 33 | Task | ✅ | Réécrit — extends CommonObject.omit(12 fields: name/lastname/firstname/civility_id/fk_account/country_id/country_code/total_ht/total_tva/total_localtax1/total_localtax2/total_ttc) + 14 champs Task. Champs spécifiques: fk_task_parent/label/description/duration_effective/date_start/date_end/planned_workload/progress/budget_amount/priority/rang/billable. Import zod/v4 |
| 34 | Thirdparty | ✅ | Réécrit — extends CommonObject.omit(5 fields: total_ht/total_tva/total_localtax1/total_localtax2/total_ttc) + ~65 champs Societe. Le schéma le plus riche. Champs identité/adresse/fiscal/statut client-fournisseur/codes comptables/pricing/incoterms/multicurrency/logo. Import zod/v4 |
| 35 | Ticket | ✅ | Réécrit — extends CommonObject.omit(24 fields: ref_ext/statut/note_public/note_private/contact_id/country_id/country_code/fk_account/canvas/total_ht/total_tva/total_localtax1/total_localtax2/total_ttc/multicurrency_code/multicurrency_tx/multicurrency_total_ht/multicurrency_total_tva/multicurrency_total_ttc/name/lastname/firstname/civility_id + civility_code) + ~30 champs Ticket. Omission la plus agressive. Fix: suppression email_from (fantôme). Champs: track_id/subject/message/fk_statut/type_code/category_code/severity_code/email_msgid/lines/messages |
| 36 | User | ✅ | Réécrit — extends CommonObject.omit(5 fields: total_ht/total_tva/total_localtax1/total_localtax2/total_ttc) + ~50 champs User. Second plus grand schéma. Champs: employee/gender/birth/login/photo/lang/email/personal_email/socialnetworks/office_phone/salary/thm/tjm/weeklyhours/dateemployment/rights(z.record)/user_group_list/accountancy_code |
| 37 | Warehouse | ✅ | Réécrit — extends CommonObject (aucun omit, API ne fait que parent cleanup) + 11 champs Entrepot. Simple. Champs: libelle/label/description/lieu/address/zip/town/region_id/phone/fax/fk_parent. Suppression ~30 champs fantômes/dupliqués |
| 38 | WebhookTarget | ✅ | Réécrit — standalone z.object (pas CommonObject : API supprime quasi tout). 9 champs: id/entity/url/trigger_codes/status/date_creation/fk_user_creat/fk_user_modif/import_key. Fix: suppression date_modification (fantôme — supprimé par Webhook API), import zod→zod/v4, numstr importé de CommonObject |
| 39 | Workstation | ✅ | Réécrit — standalone z.object (API a un nettoyage massif). 16 champs: id/entity/ref/ref_ext/import_key/label/status/type/description/nb_operators_required/thm_operator_estimated/thm_machine_estimated/note_public/note_private/date_creation/date_modification/fk_user_creat/fk_user_modif/array_options. Fix: import zod→zod/v4, numstr importé de CommonObject, suppression `.nullable()` sur tous les champs |
| 40 | ZapierHook | ✅ | Réécrit — standalone z.object (simple ModuleBuilder class, API ne fait que parent cleanup). 13 champs: id/entity/url/event/module/action/status/fk_user/date_creation/date_modification/fk_user_creat/fk_user_modif/import_key. Fix: import zod→zod/v4, numstr importé de CommonObject, suppression `.nullable()` |

### Interfaces "setup/dictionnaire" (pas de CommonObject)

| # | Interface | Statut | Notes |
|---|-----------|--------|-------|
| S1 | BusinessLegalForm | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 8 champs SQL (rowid, code, fk_pays, libelle, isvatexempted, active, module, position) |
| S2 | Civility | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 4 champs SQL (rowid, code, label, module) |
| S3 | Company | ✅ | `zod/v4`, `numstr` importé de CommonObject. ~50 champs Societe (identifiers, general, contact, legal, tax, amounts, logos, multicurrency, etc.) |
| S4 | ContactType | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 7 champs SQL (rowid, code, type, label, source, module, position) |
| S5 | Country | ✅ | `zod/v4`, `.nullable()` + JSDoc. Ajout: eec, favorite, numeric_code (Ccountry::fetch). 8 champs total |
| S6 | Currency | ✅ | `zod/v4`, `.nullable()` + JSDoc. Ajout: date_sync, rate (multicurrency). 5 champs total |
| S7 | CustomerCategory | ✅ | `zod/v4`, créé depuis Categorie::getListForItem() @phan-return. 14 champs: id, fk_parent, label, description, color, position, socid, type, entity, array_options, visible, ref_ext, multilangs |
| S8 | DeliveryTime | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 3 champs SQL (rowid, code, label) |
| S9 | Document | ✅ | `zod/v4`, `numstr` importé de CommonObject. JSDoc sur ~30 champs fichier (id, ref, name, path, date, size, type, share, etc.) |
| S10 | DocumentContent | ✅ | `zod/v4`, `.nullable()` + JSDoc. 5 champs: filename, content-type, filesize, content, encoding |
| S11 | Establishment | ✅ | `zod/v4`, créé depuis SQL list + _cleanObjectDatas. 11 champs: id, ref, label, address, zip, town, status, entity, country_id, country_code, country |
| S12 | EventAttendee | ✅ | `zod/v4`, `numstr` importé de CommonObject. JSDoc sur 23 champs ConferenceOrBoothAttendee |
| S13 | EventType | ✅ | `zod/v4`, suppression `numstr` local. `.nullable()` + JSDoc sur 5 champs SQL (id, code, type, label, module) |
| S14 | ExpenseReportType | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 7 champs SQL (id, code, label, accountancy_code, active, module, position) |
| S15 | ExtraField | ✅ | `zod/v4`, `.nullable()` + JSDoc. Ajout 11 champs manquants: id, printable, totalizable, langs, help, css, cssview, csslist, fk_user_author, fk_user_modif, datec, tms. 26 champs total |
| S16 | Gateway | ✅ | `zod/v4`, créé depuis getSocieteAccounts() SQL. 6 champs: id, fk_soc, key_account, site, date_creation, tms |
| S17 | Group | ✅ | `zod/v4`, `numstr` importé de CommonObject. Schéma large avec members (User objects imbriqués) |
| S18 | MeasuringUnit | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 7 champs SQL (rowid, code, label, short_label, active, scale, unit_type) |
| S19 | OrderingMethod | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 4 champs SQL (rowid, code, label, module) |
| S20 | OrderingOrigin | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 4 champs SQL (rowid, code, label, module) |
| S21 | PaymentTerm | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 9 champs SQL (id, code, sortorder, label, descr, type_cdr, nbjour, decalage, module) |
| S22 | PaymentType | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 5 champs SQL (id, code, type, label, module) |
| S23 | Pdf | ✅ | `zod/v4`, `.nullable()` + JSDoc. 6 champs: filename, filesize, content, langcode, template, encoding |
| S24 | RecordUnknown | ✅ | `zod/v4`, `.nullable()` + JSDoc. Placeholder type (id only) |
| S25 | Representative | ✅ | `zod/v4`, créé depuis getSalesRepresentatives() @phan-return. 16 champs: id, lastname, firstname, email, phone, office_phone, office_fax, user_mobile, personal_mobile, job, statut, status, entity, login, photo, gender |
| S26 | ShippingMethod | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 6 champs SQL (id, code, label, description, tracking, module) |
| S27 | SocialNetwork | ✅ | `zod/v4`, créé depuis SQL. 7 champs: rowid, entity, code, label, url, icon, active |
| S28 | Staff | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 5 champs SQL (id, code, libelle, active, module) |
| S29 | StateProvince | ✅ | `zod/v4`, `.nullable()` + JSDoc. Suppression: label (non set par Cstate::fetch). 6 champs: id, code_departement, code, nom, name, active |
| S30 | SupplierCategory | ✅ | `zod/v4`, créé depuis Categorie::getListForItem() @phan-return. Même structure que CustomerCategory (14 champs) |
| S31 | TicketCategory | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 6 champs SQL (rowid, code, pos, label, use_default, description) |
| S32 | TicketSeverity | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 7 champs SQL (rowid, code, pos, label, use_default, color, description) |
| S33 | TicketType | ✅ | `zod/v4`, `.nullable()` + JSDoc sur 6 champs SQL (rowid, code, pos, label, use_default, description) |
| S34 | Town | ✅ | `zod/v4`, créé depuis SQL. 5 champs: id, zip, town, fk_county, fk_country |

---

## 🔍 Méthodologie par module

Pour chaque module :
1. **Fetch** le fichier PHP source de la classe API + classe métier
2. **Comparer** les propriétés PHP public avec l'interface TS existante
3. **Supprimer** les champs retirés par `_cleanObjectDatas()` (base + override module)
4. **Ajouter** les champs manquants depuis le PHP source avec les vrais types
5. **Étendre** `CommonObjectSchema` via `.extend()` pour les champs module-spécifiques
6. **Vérifier** que `.partial().catchall(z.any())` est appliqué
7. **JSDoc détaillé obligatoire** sur chaque propriété du schéma :
   - Format : `/** @type <type PHP> — <description> */`
   - Exemples : `/** @type int — Parent BOM ID */`, `/** @type float — Quantity */`
   - Inclure les valeurs possibles quand pertinent : `/** @type int — BOM type (0=manufacturing, 1=disassemble) */`
   - Mentionner les alias dépréciés : `/** @type int — Thirdparty ID (deprecated, use socid) */`
   - Pour TOUS les schémas (principaux ET sous-schémas/lignes) : `.nullable()` obligatoire sur chaque champ individuel
   - **Référence** : `CommonObject.interfaces.ts`, `BankAccount.interfaces.ts`, `AgendaEvent.interface.ts`

---

## 📝 Changelog

- **Étape 0** : Analyse de `CommonObject.class.php` et `api.class.php` (_cleanObjectDatas) ✅
