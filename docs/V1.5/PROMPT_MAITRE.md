# PROMPT MAÎTRE — KƆGƆJI V1.5
## CSI | CƆUSƆUM INC

**Document de référence produit, UX/UI, architecture et qualité.**

- Version : 1.5 — fondation et expérience à construire
- Date de référence : 1er janvier 2027
- Signature institutionnelle : **Since 31 août 2022**
- Principe non négociable : **PREUVE D’ABORD.**

---

## 1. Identité et mission

KƆGƆJI est un produit de **CSI | CƆUSƆUM INC**. Il structure les opérations portuaires terrestres, la coordination logistique, la traçabilité des marchandises, les dossiers de preuve et l'intelligence documentaire et réglementaire.

La plateforme doit être intuitive, élégante, sobre, sécurisée, mobile-first et accessible. Son ambition est de rendre les opérations et les informations complexes compréhensibles en un clic.

**Périmètre opérationnel confirmé : exclusivement terrestre.** Les flux couverts concernent les zones portuaires terrestres, terminaux et aires logistiques, accès, marchandises, unités de chargement, transporteurs, transitaires, missions, documents et contrôles associés.

Ne pas ajouter de gestion opérationnelle de navires en mer, de navigation, de routes maritimes ou de suivi AIS en direct sans décision formelle ultérieure du propriétaire du produit.

## 2. Univers visuel et direction artistique

L'univers visuel peut s'inspirer de l'océan, de la profondeur, des horizons portuaires, des reflets lumineux et de l'ingénierie maritime. Cet univers est une signature esthétique, pas une extension du périmètre opérationnel.

- Luxe discret, minimalisme et élégance institutionnelle.
- Navigation simple, hiérarchie visuelle claire et actions compréhensibles.
- Interfaces aérées, contrastes maîtrisés, typographie soignée.
- Animations fluides mais discrètes ; aucune animation ne doit gêner une tâche.
- Mobile-first, puis tablette et ordinateur.
- Pas de surcharge décorative, de faux compteurs ni de données inventées.

### Palette de référence

- Orange : `#FF7900`
- Noir : `#000000`
- Vert : `#00D94F`
- Or : `#FFB52E`
- Orange clair : `#FFAC57`
- Blanc : `#FFFFFF`

Dégradé de signature : `linear-gradient(110deg, #FF7900, #FFB52E, #83D948, #00D94F)`.

Le logo officiel fourni par le propriétaire est la seule référence. Ne pas redessiner, déformer, recolorer arbitrairement ou remplacer sa géométrie. En l'absence du fichier logo dans le dépôt, prévoir un emplacement d'intégration et ne pas inventer de logo.

## 3. Accueil et expérience immersive

Créer une page d'accueil premium et responsive :
- horizon et environnement océanique/portuaire réaliste ;
- navire 3D uniquement comme élément illustratif d'ambiance ;
- titre KƆGƆJI ;
- signature éditoriale proposée : « L'intelligence logistique, au service de l'avenir. » ;
- action principale : « Explorer KƆGƆJI ».

Toute scène 3D de navire doit être identifiée comme illustration. Elle ne doit jamais suggérer une position réelle, une disponibilité, un mouvement opérationnel ou une donnée AIS vérifiée.

Prévoir un mode 2D léger et performant, notamment sur mobile et appareils peu puissants.

## 4. Navigation et espaces fonctionnels

Navigation cible, à adapter après validation UX :
- Accueil
- Explorer
- Opérations terrestres
- Carte des infrastructures
- Tableau de bord
- Documents et preuves
- Réglementation
- À propos
- Contact

Espace authentifié :
- vue d'ensemble ;
- organisations et espaces de travail ;
- ports, terminaux et zones terrestres ;
- marchandises et unités de chargement ;
- transporteurs, véhicules et conducteurs ;
- missions, affectations et événements de suivi ;
- dossiers documentaires et preuves ;
- obligations réglementaires, douanières et fiscales ;
- notifications, paramètres et journal d'audit.

L'interface publique ne doit jamais exposer les données réservées aux organisations.

## 5. Cartographie et données

La carte doit présenter uniquement des lieux, zones et infrastructures terrestres pertinents pour le produit : ports, terminaux, accès, entrepôts, aires logistiques, zones économiques et points d'intérêt autorisés.

Fonctions possibles : zoom, déplacement, couches, filtres, légende, fiches de détail et recherche.

Règles de vérité :
- distinguer clairement données vérifiées, données déclarées, données à confirmer et données de démonstration ;
- afficher la source, la date de collecte ou de mise à jour, la juridiction et le statut ;
- ne jamais présenter une maquette, une simulation ou un exemple comme une donnée réelle ;
- ne jamais inventer des positions, volumes, délais, tarifs, statistiques ou disponibilités ;
- ne pas publier de plans sensibles ou non autorisés.

## 6. Conformité juridique, douanière et fiscale

La plateforme doit pouvoir documenter, pour chaque juridiction concernée :
- textes et règlements portuaires applicables ;
- Code des douanes et procédures/régimes douaniers ;
- droits, taxes, TVA, redevances et tarifs ;
- exonérations et conditions d'éligibilité ;
- obligations déclaratives et échéances ;
- autorités compétentes et procédures de recours.

Chaque règle affichée doit être reliée à une source officielle et comporter, lorsque disponible : pays/juridiction, autorité émettrice, titre, référence, date de publication, date d'entrée en vigueur, article concerné, URL officielle, date de vérification et statut (en vigueur, modifié, abrogé, à confirmer).

Ne pas inventer une référence juridique ou fiscale. En cas d'incertitude, afficher « À vérifier auprès de la source officielle » et ne pas transformer une information non vérifiée en conseil juridique.

## 7. Design system, interactions et accessibilité

Définir des composants réutilisables : boutons, champs, menus, tableaux, filtres, cartes, badges de statut, panneaux, modales, notifications et états vides.

Interactions :
- transitions courtes et cohérentes ;
- retours visuels immédiats ;
- états chargement, succès, erreur et absence de données ;
- confirmation pour les opérations sensibles ;
- prévention des doubles soumissions ;
- navigation clavier et focus visible ;
- contrastes suffisants, libellés explicites et prise en charge de `prefers-reduced-motion`.

Les animations de parallaxe, tilt, effets magnétiques et transitions cinématiques sont facultatives et doivent être désactivées ou simplifiées si elles dégradent l'accessibilité ou les performances.

## 8. Langues

Langues de l'interface : français (FR), anglais (EN) et wolof (WO).

- centraliser les chaînes traduisibles ;
- conserver une terminologie métier cohérente ;
- ne pas dupliquer les données métier par langue ;
- prévoir une solution de repli lorsqu'une traduction n'est pas encore validée ;
- faire relire les traductions wolof destinées à la production.

## 9. Architecture et sécurité

Stack cible à confirmer selon le dépôt existant :
- Next.js 15 et React 19 ;
- TypeScript ;
- Tailwind CSS ;
- Supabase Auth, PostgreSQL et RLS ;
- Three.js / React Three Fiber uniquement si une scène 3D apporte une vraie valeur ;
- GSAP uniquement si nécessaire et compatible avec l'accessibilité.

Séparer présentation, logique métier, accès aux données, services et authentification.

Exigences :
- session et identité résolues côté serveur ;
- permissions vérifiées côté serveur et appliquées par RLS ;
- séparation stricte des organisations et espaces de travail ;
- refus par défaut en cas de permission inconnue ou d'erreur ;
- journalisation des actions sensibles ;
- stockage privé des preuves et documents ;
- aucune clé secrète dans le navigateur, le dépôt ou les logs ;
- ne jamais contourner RLS pour simplifier l'interface ;
- ne pas modifier les données de production sans migration revue et autorisation explicite.

Les URL de fichiers ne constituent jamais une preuve d'autorisation.

## 10. Qualité, performance et fiabilité

- vérifier le rendu mobile et les principaux navigateurs ;
- préserver les performances avec chargement différé des scènes lourdes ;
- fournir un fallback 2D ;
- gérer les erreurs réseau et les états hors ligne sans fausse confirmation ;
- valider les formulaires côté client et côté serveur ;
- tester permissions, séparation organisationnelle, workflows et composants critiques ;
- exécuter tests, typecheck et build avant publication ;
- documenter les limites et les fonctionnalités non encore disponibles.

Aucune fonctionnalité ne doit être annoncée comme opérationnelle tant qu'elle n'a pas été implémentée et vérifiée.

## 11. Livrables attendus par étapes

1. Audit du dépôt, des dépendances, des routes et de la configuration de déploiement.
2. Architecture UX et arborescence des pages.
3. Design system et intégration du logo officiel.
4. Accueil responsive et navigation.
5. Espaces opérationnels terrestres.
6. Carte des infrastructures et provenance des données.
7. Authentification, identité, organisations et permissions.
8. Documents, preuves et audit.
9. Centre réglementaire et chaîne de sources officielles.
10. Internationalisation FR/EN/WO.
11. Tests automatisés, typecheck, build et revue sécurité.
12. Déploiement Netlify contrôlé, vérification de l'URL et test de production.

Chaque étape doit être livrée, testée et documentée avant de déclarer la suivante terminée.

## 12. Règles de conduite du projet

- Préserver les modules et données existants tant qu'une migration n'est pas validée.
- Ne pas mélanger le périmètre terrestre de KƆGƆJI avec un système de navigation maritime.
- Ne pas simuler des données réelles.
- Ne pas supprimer ou remplacer le logo officiel.
- Ne pas publier une version incomplète en production.
- Signaler explicitement ce qui est conçu, codé, testé, migré et déployé.

**KƆGƆJI — PREUVE D’ABORD.**

**CSI | CƆUSƆUM INC**  
*Since 31 août 2022*
