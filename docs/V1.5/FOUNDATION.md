# KƆGƆJI V1.5 — Fondation maritime et réglementaire

Produit de **CSI | CƆUSƆUM INC**  
Statut : spécification de fondation — branche feat/v1-5-maritime-foundation  
Principe directeur : **PREUVE D’ABORD**.

## 1. Périmètre produit

KƆGƆJI V1.5 organise deux domaines complémentaires :

### Port Intelligence
- Atlas portuaire et cartographie des zones documentées ;
- jumeau numérique portuaire à vocation informative ;
- suivi des infrastructures, actifs et projets ;
- comparaison de ports selon des indicateurs sourcés ;
- centre documentaire et tableau de bord stratégique.

### Regulatory Intelligence
- veille juridique portuaire et maritime ;
- réglementation douanière et régimes douaniers ;
- droits, taxes, TVA, redevances et tarifs portuaires ;
- exonérations et conditions d’éligibilité ;
- obligations déclaratives, délais et autorités compétentes ;
- contrôles de conformité documentaires et traçabilité des vérifications.

La V1.5 ne présume pas que COUSOUM INC exploite un port, un navire, un terminal ou un service de navigation. Les données sont destinées à l’information, à la coordination et à l’aide documentaire.

## 2. Règles de vérité et de provenance

Toute donnée technique, opérationnelle ou réglementaire affichée comme un fait doit être accompagnée, lorsque disponible, de :
- source émettrice et URL ou référence documentaire ;
- juridiction et autorité compétente ;
- date de publication ou d’émission ;
- date de collecte et dernière vérification ;
- période de validité ou date d’expiration ;
- statut de réalisation ;
- niveau de fiabilité et état de revue ;
- auteur ou responsable de la validation interne.

### Statuts des projets et infrastructures

Utiliser exclusivement les statuts suivants :
- EXISTING : infrastructure existante et attestée ;
- UNDER_CONSTRUCTION : travaux en cours attestés ;
- OFFICIALLY_ANNOUNCED : annonce officielle, réalisation non confirmée ;
- PLANNED : projet planifié, non réalisé ;
- CONCEPTUAL : hypothèse ou simulation de travail ;
- UNKNOWN : statut non établi par une source suffisante.

Une annonce, une concession ou une date prévisionnelle ne constitue jamais une preuve de mise en service.

### Statuts documentaires

- DRAFT : brouillon non vérifié ;
- SUBMITTED : source déposée, contrôle en attente ;
- VERIFIED : source contrôlée par un réviseur habilité ;
- REJECTED : source écartée, motif conservé ;
- EXPIRED : validité échue ;
- SUPERSEDED : remplacée par une version plus récente.

Une donnée expirée ou remplacée ne doit pas être présentée comme la règle ou la valeur actuelle.

## 3. Modèle de source

Chaque source doit être rattachée à un émetteur identifiable et à une juridiction lorsqu’il s’agit d’une règle. Distinguer :
1. source primaire officielle (loi, décret, arrêté, autorité portuaire, administration, document officiel) ;
2. source institutionnelle secondaire ;
3. source professionnelle ou académique ;
4. source médiatique ;
5. contribution utilisateur non vérifiée.

Les sources secondaires peuvent contextualiser une information, mais ne remplacent pas le texte officiel pour établir une obligation, un taux ou une redevance.

## 4. Fiche réglementaire minimale

Une règle ou obligation doit, au minimum, préciser :
- pays et juridiction ;
- domaine et catégorie ;
- titre exact du texte ;
- nature du texte, numéro, date et autorité émettrice ;
- articles ou dispositions concernés ;
- date d’entrée en vigueur et période de validité ;
- opérateurs et opérations concernés ;
- obligation, échéance et autorité destinataire ;
- taux, assiette, devise et unité, si applicables ;
- exonérations, conditions et pièces justificatives ;
- source officielle et date de dernière vérification ;
- statut de validation et historique des modifications.

Ne jamais calculer ou afficher un taux fiscal ou douanier sans texte source applicable, assiette, date d’effet et juridiction clairement établis.

## 5. Comparaison portuaire

Les ports de référence initiaux sont :
- Port autonome de Dakar ;
- Port de Bargny-Sendou ;
- Port de Ndayane ;
- Port of Rotterdam.

La comparaison doit séparer les faits observés, les valeurs publiées par les autorités, les objectifs de projet et les estimations. Les cadres juridiques, douaniers et fiscaux restent propres à chaque juridiction : aucune équivalence réglementaire ne doit être supposée.

Pour les données nautiques, hydrographiques ou d’ingénierie, exiger une source officielle et suffisamment récente. Une image satellite, une illustration ou une visualisation IA ne constitue ni un levé hydrographique ni un plan d’ingénierie.

Toute visualisation générée par IA doit porter la mention :

> Visualisation conceptuelle générée par IA. Non destinée à la navigation ou à l’ingénierie.

## 6. Gouvernance, accès et audit

La V1.5 s’appuie sur les rôles d’espace de travail déjà définis dans la fondation Supabase :
- OWNER ;
- ADMIN ;
- EDITOR ;
- ANALYST ;
- VIEWER ;
- AUDITOR.

Les droits effectifs doivent rester imposés côté serveur et par les politiques RLS, jamais uniquement par l’interface. Les documents privés ne doivent pas être exposés par URL publique. Toute création, modification, validation, révocation ou suppression logique d’une donnée sensible doit laisser une trace d’audit.

Les données d’un espace de travail ne doivent jamais être accessibles à un autre espace sans autorisation explicite.

## 7. Principes UX et langues

- conception mobile-first ;
- navigation courte, libellés simples et hiérarchie visuelle calme ;
- élégance sobre, neutralité et lisibilité ;
- trois langues cibles : français, anglais et wolof ;
- afficher la provenance et le statut sans surcharger l’écran ;
- distinguer clairement « information », « à vérifier » et « validé ».

## 8. Limites d’usage

KƆGƆJI fournit une aide documentaire et informationnelle. Il ne remplace pas :
- les autorités portuaires ou maritimes ;
- les administrations douanières et fiscales ;
- les conseils juridiques, fiscaux ou douaniers qualifiés ;
- les cartes nautiques, avis aux navigateurs ou levés hydrographiques officiels ;
- les inspections et certifications techniques.

Une vérification humaine compétente est requise avant toute décision opérationnelle, déclaration officielle, paiement, navigation ou engagement contractuel.

## 9. Critères d’acceptation de la fondation

La fondation est acceptable lorsque :
1. toute donnée factuelle possède une provenance traçable ;
2. les statuts de réalisation et de validité sont visibles ;
3. les règles fiscales et douanières sont liées à leur juridiction et à leurs textes ;
4. les valeurs périmées ne sont jamais confondues avec les valeurs en vigueur ;
5. les autorisations sont appliquées par RLS et contrôles serveur ;
6. les actions sensibles sont auditables ;
7. les trois langues peuvent être activées sans dupliquer les données métier ;
8. aucune donnée technique, juridique ou statistique n’est inventée pour remplir un tableau de bord.

---

**CSI | CƆUSƆUM INC**  
*Un clic et l’univers s’ouvre.*  
*PREUVE D’ABORD.*