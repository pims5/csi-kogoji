# KƆGƆJI V1.6 — Périmètre métier et conformité

## Positionnement
Plateforme de coordination du transport terrestre, des opérations de transit, des formalités douanières, de la fluidité logistique, de la comptabilité et de la conformité juridique. Périmètre initial : Sénégal ; extension Mali après validation des règles nationales applicables.

## Modules fonctionnels

### 1. Comptabilité
- Référentiel SYSCOHADA, journaux, pièces justificatives, écritures en partie double.
- Factures clients/fournisseurs, avoirs, règlements, rapprochements, échéances et relances.
- Ventilation par mission, client, corridor, terminal, transitaire et centre de coûts.
- TVA, droits, taxes, redevances et retenues : calculs datés, juridiction et texte source obligatoires.
- Piste d'audit inaltérable ; correction par contre-écriture, jamais par effacement d'une écriture validée.
- Devise de base XOF pour le pilote Sénégal ; aucune conversion sans taux, date et source.
- Exports et états soumis à validation comptable humaine.

### 2. Douane
- Dossiers import, export, transit, transbordement et régimes suspensifs lorsque juridiquement applicables.
- Déclaration, manifeste/lettre de voiture et pièces liées ; nomenclature tarifaire, origine, valeur, poids/quantité.
- Liquidation simulée puis validée par un professionnel habilité ; droits, taxes, exonérations et garanties.
- Contrôles, mainlevée, litiges, délais, pénalités et preuves horodatées.
- Aucun classement tarifaire ni montant fiscal présenté comme définitif sans validation et texte en vigueur.

### 3. Maison de transit
- Espace multi-organisations pour commissionnaires/transitaires, importateurs, transporteurs et clients.
- Mandats, habilitations, contrats, dossiers, pièces, instructions, échéances et responsabilités.
- Affectation des intervenants et séparation des accès par organisation et dossier.
- Historique des remises, validations, demandes de pièces et accusés de réception.

### 4. Fluidité logistique
- Chronologie départ, arrivée, contrôle, attente, inspection, dédouanement, mainlevée et livraison.
- Mesures calculées à partir d'événements réels : temps d'attente, temps de traitement, temps de transit, taux de dossiers complets.
- Horodatage, lieu, acteur, preuve, source et statut de vérification pour chaque événement.
- Aucun score de fluidité inventé ; données insuffisantes affichées comme « — ».

### 5. Lois, droits et devoirs
- Référentiel par juridiction, matière, autorité, texte, article, date de publication et période de validité.
- Droits et obligations distincts par acteur : chargeur, importateur, transporteur, transitaire, commissionnaire, exploitant de terminal et administration.
- Échéances, pièces requises, contrôles, conséquences et voies de recours.
- Historique des versions et alertes d'entrée en vigueur/abrogation.
- Les obligations sont contextualisées ; la plateforme n'affirme pas qu'une règle s'applique sans vérifier la juridiction, la date et le statut du texte.

### 6. Jurisprudence
- Décisions indexées par juridiction, chambre, matière, numéro, date, parties si publiables, articles cités, résumé et portée.
- Séparation entre décision officielle, publication secondaire et commentaire éditorial.
- Citation de la source primaire, lien, date de consultation et statut d'authenticité.
- Aucune décision ni interprétation fabriquée ; résumé assisté clairement distingué du texte de la décision.

## Gouvernance des sources
Chaque règle doit avoir : pays/juridiction, autorité émettrice, type de texte, référence exacte, date d'adoption, date de publication, entrée en vigueur, fin de validité/abrogation si connue, URL/source primaire, version, articles concernés, date de vérification et responsable de validation.

Priorité des sources : Journal officiel et administrations compétentes ; OHADA pour les actes uniformes ; juridictions pour les décisions ; sources secondaires uniquement en complément et clairement étiquetées.

## Sources de départ vérifiées — Sénégal
- Code des douanes : Loi n° 2014-10 du 28 février 2014, Journal officiel n° 6787 du 26 avril 2014. Archives publiques : https://www.archives.sn/docs/codes/code-des-douanes-du-senegal-loi-2014-10
- Fiscalité : DGID, page officielle « Lois et règlements » et CGI édition 2025 : https://www.dgid.sn/loi-reglement
- Comptabilité : Acte uniforme OHADA relatif au droit comptable et à l'information financière (AUDCIF), adopté le 26 janvier 2017 ; entrée en vigueur 1er janvier 2018 pour les comptes personnels et 1er janvier 2019 pour les comptes consolidés/combinés et IFRS : https://www.ohada.org/acte-uniforme-relatif-au-droit-comptable-et-a-linformation-financiere-audcif/
- Jurisprudence : Cour suprême du Sénégal, portail de jurisprudence et service de documentation : https://www.coursupreme.sn/jurisprudence/ et https://www.coursupreme.sn/demarches/trouver-une-decision/

## Garde-fous techniques
- Les tables réglementaires existantes ne sont pas un substitut à un grand livre comptable.
- Les modules comptabilité et maison de transit ne sont pas déclarés opérationnels tant que leurs tables, workflows, tests, contrôles d'accès et audit ne sont pas implémentés.
- Les montants douaniers/fiscaux doivent être versionnés et recalculables selon la date de l'opération.
- Multi-tenant strict, RLS par organisation/espace, privilèges SQL minimaux, Storage privé.
- Audit des actions sensibles ; pas de suppression d'une pièce comptable validée.
- Authentification par lien e-mail uniquement pour les utilisateurs préalablement autorisés ; désactivation de l'auto-inscription publique.
